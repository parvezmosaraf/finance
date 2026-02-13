import { pool } from './db.js';

export const getBudgets = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM budgets ORDER BY category');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching budgets:', error);
    res.status(500).json({ error: 'Failed to fetch budgets' });
  }
};

export const createBudget = async (req, res) => {
  try {
    const { category, limit_amount, period } = req.body;
    
    const result = await pool.query(
      'INSERT INTO budgets (category, limit_amount, period) VALUES ($1, $2, $3) RETURNING *',
      [category, limit_amount, period || 'monthly']
    );
    
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating budget:', error);
    res.status(500).json({ error: 'Failed to create budget' });
  }
};

export const updateBudget = async (req, res) => {
  try {
    const { id } = req.params;
    const { category, limit_amount, period } = req.body;
    
    const result = await pool.query(
      'UPDATE budgets SET category = $1, limit_amount = $2, period = $3 WHERE id = $4 RETURNING *',
      [category, limit_amount, period, id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Budget not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating budget:', error);
    res.status(500).json({ error: 'Failed to update budget' });
  }
};

export const deleteBudget = async (req, res) => {
  try {
    const { id } = req.params;
    
    const result = await pool.query(
      'DELETE FROM budgets WHERE id = $1 RETURNING *',
      [id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Budget not found' });
    }
    
    res.json({ message: 'Budget deleted successfully' });
  } catch (error) {
    console.error('Error deleting budget:', error);
    res.status(500).json({ error: 'Failed to delete budget' });
  }
};
