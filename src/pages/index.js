'use client'; // necesario para usar hooks y estado
import styles from '../styles/login.module.css';
import { useState } from 'react';
import { login } from '@/sevice/authService'; 
import { useRouter } from 'next/router';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login({ email, password });
    if (result) {
      router.push('/inicio');
      console.log('Login exitoso', result);
    } else {
      console.error('Error al iniciar sesión');
    }
  };

  return (
    <div className={styles.loginContainer}>
      <h1 className={styles.title}>Iniciar Sesión</h1>
      <form onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        className={styles.input}
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      
      <button className={styles.button} type="submit">Login</button>
    </form>
    </div>
    
  );
}
