// Formes des données renvoyées par l'API v1 de Portfolio-MVC.

export interface Technology {
  id: number;
  nom: string;
}

export interface Project {
  id: number;
  titre: string;
  description: string;
  date: string | null;
  image: string | null;
  image_url: string | null;
  technologies: Technology[];
}

export interface Competence {
  id: number;
  nom: string;
  technologies: Technology[];
}

export interface MessagePayload {
  nom: string;
  email: string;
  message: string;
  website?: string; // pot de miel anti-spam, toujours vide pour un humain
}

export interface MessageCreated {
  id: number;
  message: string;
}
