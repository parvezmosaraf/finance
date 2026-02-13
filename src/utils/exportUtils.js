import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { saveAs } from 'file-saver';
import { EXPENSE_CATEGORIES, formatCurrency } from './calculations';

export function exportToCSV(income, expenses, summary, borrowed, owed, bankAccounts, savings) {
  let csvContent = '\uFEFF';
  
  csvContent += 'FinanceFlow Financial Report\n';
  csvContent += `Generated: ${new Date().toLocaleDateString()}\n\n`;
  
  csvContent += 'BUDGET SUMMARY\n';
  csvContent += `Total Income,${summary.totalIncome}\n`;
  csvContent += `Total Expenses,${summary.totalExpenses}\n`;
  csvContent += `Net Savings,${summary.netSavings}\n`;
  csvContent += `Savings Rate,${summary.savingsRate}%\n\n`;
  
  csvContent += 'INCOME\n';
  csvContent += 'Date,Name,Amount\n';
  income.forEach(item => {
    csvContent += `${item.date || ''},"${item.name}",${item.amount}\n`;
  });
  csvContent += `Total Income,${summary.totalIncome}\n\n`;
  
  csvContent += 'EXPENSES\n';
  csvContent += 'Date,Category,Name,Amount\n';
  expenses.forEach(item => {
    const category = EXPENSE_CATEGORIES.find(c => c.id === item.category)?.name || item.category;
    csvContent += `${item.date || ''},"${category}","${item.name}",${item.amount}\n`;
  });
  csvContent += `Total Expenses,${summary.totalExpenses}\n\n`;
  
  csvContent += 'BORROWED MONEY (Money Owed to You)\n';
  csvContent += 'Date,Name,Amount,Status\n';
  if (borrowed && borrowed.length > 0) {
    borrowed.forEach(item => {
      csvContent += `${item.date || ''},"${item.name}",${item.amount},${item.status}\n`;
    });
  }
  csvContent += `Total Unpaid,${borrowed ? borrowed.filter(b => b.status === 'unpaid').reduce((sum, b) => sum + b.amount, 0) : 0}\n\n`;
  
  csvContent += 'OWED MONEY (Money You Owe)\n';
  csvContent += 'Date,Name,Amount,Status\n';
  if (owed && owed.length > 0) {
    owed.forEach(item => {
      csvContent += `${item.date || ''},"${item.name}",${item.amount},${item.status}\n`;
    });
  }
  csvContent += `Total Unpaid,${owed ? owed.filter(o => o.status === 'unpaid').reduce((sum, o) => sum + o.amount, 0) : 0}\n\n`;
  
  csvContent += 'BANK ACCOUNTS\n';
  csvContent += 'Bank,Account Number,Type,Balance\n';
  if (bankAccounts && bankAccounts.length > 0) {
    bankAccounts.forEach(item => {
      csvContent += `"${item.bankName}","${item.accountNumber || ''}",${item.accountType},${item.balance}\n`;
    });
  }
  csvContent += `Total Balance,${bankAccounts ? bankAccounts.reduce((sum, b) => sum + b.balance, 0) : 0}\n\n`;
  
  csvContent += 'SAVINGS & INVESTMENTS\n';
  csvContent += 'Date,Name,Type,Interest Rate,Amount\n';
  if (savings && savings.length > 0) {
    savings.forEach(item => {
      csvContent += `${item.date || ''},"${item.name}",${item.type},${item.interestRate || 0}%,${item.amount}\n`;
    });
  }
  csvContent += `Total Savings,${savings ? savings.reduce((sum, s) => sum + s.amount, 0) : 0}\n`;
  
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8' });
  saveAs(blob, `financial-report-${Date.now()}.csv`);
}

export function exportToPDF(income, expenses, summary, borrowed, owed, bankAccounts, savings) {
  const doc = new jsPDF();
  
  const pageWidth = doc.internal.pageSize.getWidth();
  
  doc.setFillColor(99, 102, 241);
  doc.rect(0, 0, pageWidth, 35, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('FinanceFlow', 20, 22);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text('Financial Report', pageWidth - 20, 22, { align: 'right' });
  
  doc.setTextColor(30, 30, 30);
  doc.setFontSize(10);
  doc.text(`Generated: ${new Date().toLocaleDateString()}`, 20, 45);
  
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Budget Summary', 20, 60);
  
  doc.autoTable({
    startY: 65,
    head: [['Metric', 'Value']],
    body: [
      ['Total Income', formatCurrency(summary.totalIncome)],
      ['Total Expenses', formatCurrency(summary.totalExpenses)],
      ['Net Savings', formatCurrency(summary.netSavings)],
      ['Savings Rate', `${summary.savingsRate.toFixed(1)}%`],
    ],
    theme: 'striped',
    headStyles: { fillColor: [99, 102, 241] },
  });
  
  let currentY = doc.lastAutoTable.finalY + 15;
  
  if (bankAccounts && bankAccounts.length > 0) {
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Bank Accounts', 20, currentY);
    
    doc.autoTable({
      startY: currentY + 5,
      head: [['Bank', 'Account Type', 'Balance']],
      body: bankAccounts.map(item => [item.bankName, item.accountType, formatCurrency(item.balance)]),
      theme: 'striped',
      headStyles: { fillColor: [59, 130, 246] },
    });
    
    currentY = doc.lastAutoTable.finalY + 15;
    
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text(`Total Bank Balance: ${formatCurrency(bankAccounts.reduce((sum, b) => sum + b.balance, 0))}`, 20, currentY);
    currentY += 10;
  }
  
  if (savings && savings.length > 0) {
    currentY += 5;
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Savings & Investments', 20, currentY);
    
    doc.autoTable({
      startY: currentY + 5,
      head: [['Name', 'Type', 'Interest %', 'Amount']],
      body: savings.map(item => [item.name, item.type, `${item.interestRate || 0}%`, formatCurrency(item.amount)]),
      theme: 'striped',
      headStyles: { fillColor: [139, 92, 246] },
    });
    
    currentY = doc.lastAutoTable.finalY + 15;
    
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text(`Total Savings: ${formatCurrency(savings.reduce((sum, s) => sum + s.amount, 0))}`, 20, currentY);
    currentY += 10;
  }
  
  if (borrowed && borrowed.length > 0) {
    currentY += 5;
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Borrowed Money (Owed to You)', 20, currentY);
    
    doc.autoTable({
      startY: currentY + 5,
      head: [['Name', 'Amount', 'Status']],
      body: borrowed.map(item => [item.name, formatCurrency(item.amount), item.status === 'paid' ? 'Paid' : 'Unpaid']),
      theme: 'striped',
      headStyles: { fillColor: [16, 185, 129] },
    });
    
    currentY = doc.lastAutoTable.finalY + 15;
    
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    const totalUnpaid = borrowed.filter(b => b.status === 'unpaid').reduce((sum, b) => sum + b.amount, 0);
    doc.text(`Total Outstanding: ${formatCurrency(totalUnpaid)}`, 20, currentY);
    currentY += 10;
  }
  
  if (owed && owed.length > 0) {
    currentY += 5;
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Owed Money (You Owe)', 20, currentY);
    
    doc.autoTable({
      startY: currentY + 5,
      head: [['Name', 'Amount', 'Status']],
      body: owed.map(item => [item.name, formatCurrency(item.amount), item.status === 'paid' ? 'Paid' : 'Unpaid']),
      theme: 'striped',
      headStyles: { fillColor: [239, 68, 68] },
    });
    
    currentY = doc.lastAutoTable.finalY + 15;
    
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    const totalUnpaid = owed.filter(o => o.status === 'unpaid').reduce((sum, o) => sum + o.amount, 0);
    doc.text(`Total Outstanding: ${formatCurrency(totalUnpaid)}`, 20, currentY);
    currentY += 10;
  }
  
  currentY += 5;
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Income Sources', 20, currentY);
  
  if (income.length > 0) {
    doc.autoTable({
      startY: currentY + 5,
      head: [['Date', 'Name', 'Amount']],
      body: income.map(item => [item.date || '-', item.name, formatCurrency(item.amount)]),
      theme: 'striped',
      headStyles: { fillColor: [16, 185, 129] },
    });
  } else {
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('No income sources added', 20, currentY + 15);
  }
  
  currentY = doc.lastAutoTable.finalY + 15;
  
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Expenses', 20, currentY);
  
  if (expenses.length > 0) {
    doc.autoTable({
      startY: currentY + 5,
      head: [['Date', 'Category', 'Name', 'Amount']],
      body: expenses.map(item => [
        item.date || '-',
        EXPENSE_CATEGORIES.find(c => c.id === item.category)?.name || item.category,
        item.name,
        formatCurrency(item.amount)
      ]),
      theme: 'striped',
      headStyles: { fillColor: [239, 68, 68] },
    });
  } else {
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('No expenses added', 20, currentY + 15);
  }
  
  doc.save(`financial-report-${Date.now()}.pdf`);
}
