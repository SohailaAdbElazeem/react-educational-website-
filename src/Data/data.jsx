import { CiMap } from "react-icons/ci";
import { FaImages, FaCreditCard, FaUser, FaShoppingCart } from "react-icons/fa";

export const cartData = [
  {
    id: 1,
    img: <CiMap />,
    title: "Location Services",
    description: "Provides accurate location tracking and map-based services.",
    color: "#E74054",
    bgColor: "#FFDCD1",
  },
  {
    id: 2,
    img: <FaImages />,
    title: "Image Gallery",
    description: "Upload, manage, and display images in a clean and responsive gallery.",
    color: "#2DC071",
    bgColor: "#E6F7EE",
  },
  {
    id: 3,
    img: <FaCreditCard />,
    title: "Secure Payments",
    description: "Handle online payments securely using multiple payment methods.",
    color: "#23A6F0",
    bgColor: "#E8F4FF",
  },
//   {
//     id: 4,
//     img: <FaUser />,
//     title: "User Management",
//     description: "Manage user profiles, roles, and authentication efficiently.",
//     color: "#FFB703",
//     bgColor: "#FFF4D6",
//   },
//   {
//     id: 5,
//     img: <FaShoppingCart />,
//     title: "Online Shopping",
//     description: "Complete shopping experience with cart, checkout, and orders.",
//     color: "#8E44AD",
//     bgColor: "#F3E8FF",
//   },
];


export const courseData=[
  {
    "id": 1,
    "image": "https://media.istockphoto.com/id/869155894/vector/online-training.jpg?s=612x612&w=0&k=20&c=E-_RGAHB0a2f6wxlP8KX7NLFG5c5I9O1iY2Ak131_uI=",
    "title": "Mastering Sales Techniques",
    "description": "Learn advanced sales strategies to close more deals.",
    "rate": 4.7,
    "department": "Sales",
    "price": 199.99,
    "discount": 20,
    "duration": "15h 30m",
    "lesson": 12,
    "sales":80
  },
  {
    "id": 2,
    "image": "https://thumbs.dreamstime.com/b/child-s-hand-arrange-course-word-closeup-wooden-alphabets-table-as-162967396.jpg",
    "title": "React.js for Beginners",
    "description": "Start building dynamic web applications using React.js.",
    "rate": 4.5,
    "department": "Programming",
    "price": 149.99,
    "discount": 15,
    "duration": "20h 00m",
    "lesson": 18,
     "sales":40
  },
  {
    "id": 3,
    "image": "https://img.freepik.com/free-vector/learning-management-system-abstract-concept-illustration-educational-technology-online-learning-delivery-software-application-training-course-tutoring-program-access_335657-3474.jpg?semt=ais_hybrid&w=740&q=80",
    "title": "Digital Marketing Essentials",
    "description": "Master social media, SEO, and email marketing campaigns.",
    "rate": 4.3,
    "department": "Marketing",
    "price": 129.99,
    "discount": 10,
    "duration": "12h 45m",
    "lesson": 10,
     "sales":70
  },
  {
    "id": 4,
    "image": "https://www.shutterstock.com/image-illustration/course-materials-on-learning-management-600nw-2538498945.jpg",
    "title": "Python Data Science",
    "description": "Learn data analysis, visualization, and machine learning in Python.",
    "rate": 4.8,
    "department": "Programming",
    "price": 249.99,
    "discount": 25,
    "duration": "25h 00m",
    "lesson": 22,
     "sales":42
  },
  {
    "id": 5,
    "image": "https://blog.coursify.me/wp-content/uploads/2023/11/how-to-use-images-online-course-coursifyme.jpg",
    "title": "Project Management Fundamentals",
    "description": "Learn how to plan, execute, and manage projects effectively.",
    "rate": 4.6,
    "department": "Management",
    "price": 179.99,
    "discount": 30,
    "duration": "18h 30m",
    "lesson": 14,
     "sales":84
  },
  {
    "id": 7,
    "image": "https://thumbs.dreamstime.com/b/child-s-hand-arrange-course-word-closeup-wooden-alphabets-table-as-162967396.jpg",
    "title": "React.js for Beginners",
    "description": "Start building dynamic web applications using React.js.",
    "rate": 4.5,
    "department": "Programming",
    "price": 149.99,
    "discount": 15,
    "duration": "20h 00m",
    "lesson": 18,
     "sales":40
  },
]


export const ratingData = [
  {
    id: 2,
    stars:  "******",
    img: "https://randomuser.me/api/portraits/women/45.jpg",
    description:
      "Great learning experience! The content was easy to follow and suitable for beginners.",
    name: "Sara Ahmed",
    job: "Frontend Developer",
  },
  {
    id: 3,
    stars:  "*******",
    img: "https://randomuser.me/api/portraits/men/64.jpg",
    description:
      "One of the best courses I’ve taken. It helped me improve my skills and build real projects.",
    name: "Mohamed Ali",
    job: "Backend Developer",
  },
  {
    id: 4,
    stars:  "*******",
    img: "https://randomuser.me/api/portraits/women/22.jpg",
    description:
      "Good course overall, but I think some sections could be explained in more detail.",
    name: "Nour Hassan",
    job: "Computer Science Student",
  },
];
