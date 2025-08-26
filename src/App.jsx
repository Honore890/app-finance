import { useEffect, useState } from 'react'
import './App.css'
import api from './api';
import toast from 'react-hot-toast';

/*
code typeScript
type Transaction = {
  id: string;
  text: String;
  amount: number;
  created_at: string
}
*/
function App() {
  const [transaction, setTransaction] = useState([]);

  const getTransactions = async()=>{
    try {
      const res = await api.get('transactions/');
      setTransaction(res.data)
      toast.success("Transactions chargées")
    } catch (error) {
      console.error("Erreur chargement transaction, "+error);
      toast.error("Erreur chargement");

    }
  }

  useEffect(()=>{
    getTransactions();
  },[])
  return (
    <>
      <button className='btn btn-sm'>Cliquez moi</button>
    </>
  )
}

export default App
