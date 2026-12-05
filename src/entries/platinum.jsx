import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '../styles.css';
import ProjectPage from '../components/ProjectPage.jsx';
import { platinum } from '../data/projects.js';

document.title = platinum.seo.title;
createRoot(document.getElementById('root')).render(<ProjectPage p={platinum} />);
