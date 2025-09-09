import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from './components/Login';
import { AuthProvider} from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import ThemeProvider from './context/Theme';





function App() {
  return (
    <>
    <div className="App">
      
    
     <ThemeProvider>
        <AuthProvider>
          <CartProvider>
            <Login></Login>
          </CartProvider>
      </AuthProvider>
      </ThemeProvider>
      
    </div>
    </>
  );
}

export default App;
