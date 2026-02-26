import express from 'express';
import Todo from '../models/Todo.js';

const router = express.Router();

router.get('/', async (req, res) => {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
});
router.post('/', async (req, res) => {
    try {
      const { text } = req.body;
      const newTodo = new Todo({ text });
  
      await newTodo.save();
      res.status(201).json(newTodo);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  });

router.put('/:id',async (req, res) => {
    try{
        const todo = await Todo.findById(req.params.id);
    todo.completed = !todo.completed;
    await todo.save();
    res.json(todo);
    }
    catch(err){
        console.error(err);
    }
});

router.delete('/:id', async (req, res) => {
    try{
        await Todo.findByIdAndDelete(req.params.id);
    res.json({message: 'Todo deletd'});
    
    }
    catch(err){
        console.error(err);
    }
});

export default router;