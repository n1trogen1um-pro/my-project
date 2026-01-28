import {
  type InsertMessage,
  type InsertProject,
  type Message,
  type Project
} from "@shared/schema";

// Теперь храним данные прямо в оперативной памяти (In-Memory Storage)
export interface IStorage {
  createMessage(message: InsertMessage): Promise<Message>;
  getProjects(): Promise<Project[]>;
  createProject(project: InsertProject): Promise<Project>;
}

export class MemStorage implements IStorage {
  private messages: Message[] = [];
  private projects: Project[] = [];
  private currentMessageId = 1;
  private currentProjectId = 1;

  constructor() {
    // Инициализируем проекты сразу при создании хранилища
    this.seedProjects();
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const message: Message = {
      ...insertMessage,
      id: this.currentMessageId++,
      createdAt: new Date().toISOString(),
    };
    this.messages.push(message);
    return message;
  }

  async getProjects(): Promise<Project[]> {
    return this.projects;
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const project: Project = {
      ...insertProject,
      id: this.currentProjectId++,
    };
    this.projects.push(project);
    return project;
  }

  private seedProjects() {
    const initialProjects = [
      {
        title: "Минималистичный дизайн",
        description: "Концепция веб-сайта для архитектурного бюро.",
        imageUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb"
      },
      {
        title: "Интернет-магазин",
        description: "Платформа электронной коммерции для бренда одежды.",
        imageUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8"
      },
      {
        title: "Мобильное приложение",
        description: "UI/UX дизайн для фитнес-трекера.",
        imageUrl: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c"
      }
    ];

    initialProjects.forEach(p => {
      this.projects.push({ ...p, id: this.currentProjectId++ });
    });
  }
}

export const storage = new MemStorage();
