import express from "express";
import bodyParser from "body-parser";
import { config } from "dotenv";
import sequelize from "./utils/database.js";
import Message from "./models/messages.js";
import cors from 'cors';

config();

const app = express();

app.use(cors({
  origin: 'http://localhost:3000', 
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

app.use(bodyParser.json());

app.get("/getAllMessages", async (req, res, next) => {
  try {
    const messages = await Message.findAll();
    res.status(200).json({
      success:true,
      data: messages
    });
  }catch(error) {
    next(error);
  }
});

app.post("/addMessage", async (req, res, next) => {
  try {
    const { message } = req.body;

    if (!message || message.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: "Treść wiadomości nie może być pusta"
      });
    }

    const newMessage = await Message.create({
      message: message
    });

    res.status(201).json({
      success: true,
      data: newMessage
    });
  } catch (error) {
    next(error);
  }
});

app.delete("/deleteMessage/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const deleted = await Message.destroy({
      where: { id: id }
    });

    if (deleted) {
      res.status(200).json({ success: true, message: "Usunięto pomyślnie" });
    } else {
      res.status(404).json({ success: false, message: "Nie znaleziono wiadomości" });
    }
  } catch (error) {
    next(error);
  }
});

app.put("/updateMessage/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const { message } = req.body;

    const [updated] = await Message.update({ message }, { where: { id } });

    if (updated) {
      res.status(200).json({ success: true, message: "Zaktualizowano" });
    } else {
      res.status(404).json({ success: false, message: "Nie znaleziono" });
    }
  } catch (error) {
    next(error);
  }
});

app.use((error, req, res, next) => {
  const status = error.statusCode || 500;
  const message = error.message;
  const data = error.data;

  res.status(status).json({ success: false, message: message, data: data });
});

sequelize
  .authenticate() 
  .then(() => {
    console.log("Connection has been established successfully.");
    
    const PORT = process.env.PORT || 3000; 
    
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Unable to connect to the database: ", error);
    process.exit(1); 
  });
