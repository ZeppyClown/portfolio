export const projects = [
  {
    id: 1,
    title: "Image Classification with CNN",
    category: "computer-vision",
    description: "Deep learning model for classifying medical images with 95% accuracy using transfer learning and custom CNN architecture.",
    technologies: ["Python", "TensorFlow", "Keras", "OpenCV"],
    image: null,
    github: "https://github.com",
    demo: "https://demo.com",
    highlights: [
      "Transfer learning with ResNet50",
      "Data augmentation pipeline",
      "Grad-CAM visualization"
    ]
  },
  {
    id: 2,
    title: "Sentiment Analysis Engine",
    category: "nlp",
    description: "NLP pipeline for analyzing customer feedback sentiment using transformer models with 92% F1 score.",
    technologies: ["Python", "PyTorch", "Hugging Face", "BERT"],
    image: null,
    github: "https://github.com",
    demo: null,
    highlights: [
      "Fine-tuned BERT model",
      "Multi-language support",
      "REST API deployment"
    ]
  },
  {
    id: 3,
    title: "Movie Recommendation System",
    category: "recommender",
    description: "Collaborative filtering system for personalized movie recommendations serving 10K+ daily predictions.",
    technologies: ["Python", "Scikit-learn", "Pandas", "Flask"],
    image: null,
    github: "https://github.com",
    demo: "https://demo.com",
    highlights: [
      "Matrix factorization",
      "Hybrid filtering approach",
      "Real-time predictions"
    ]
  },
  {
    id: 4,
    title: "Real-time Object Detection",
    category: "computer-vision",
    description: "YOLO-based object detection system achieving 30 FPS inference for autonomous vehicle applications.",
    technologies: ["Python", "PyTorch", "YOLOv8", "Docker"],
    image: null,
    github: "https://github.com",
    demo: null,
    highlights: [
      "Custom trained YOLOv8",
      "Edge deployment optimization",
      "Real-time inference at 30 FPS"
    ]
  }
];

export const categories = [
  { id: "all", label: "All Projects" },
  { id: "computer-vision", label: "Computer Vision" },
  { id: "nlp", label: "NLP" },
  { id: "recommender", label: "Recommender Systems" }
];
