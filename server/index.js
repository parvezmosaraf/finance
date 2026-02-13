import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initDatabase } from './schema.js';
import * as transactions from './transactions.js';
import * as budgets from './budgets.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/transactions', transactions.getTransactions);
app.post('/api/transactions', transactions.createTransaction);
app.put('/api/transactions/:id', transactions.updateTransaction);
app.delete('/api/transactions/:id', transactions.deleteTransaction);

app.get('/api/budgets', budgets.getBudgets);
app.post('/api/budgets', budgets.createBudget);
app.put('/api/budgets/:id', budgets.updateBudget);
app.delete('/api/budgets/:id', budgets.deleteBudget);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

const startServer = async () => {
  try {
    await initDatabase();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
