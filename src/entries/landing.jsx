import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '../styles.css';
import Landing from '../components/Landing.jsx';

createRoot(document.getElementById('root')).render(<Landing />);
