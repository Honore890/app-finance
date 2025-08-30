import { useEffect, useState } from 'react'
import './App.css'
import api from './api';
import toast from 'react-hot-toast';
import {ArrowDownCircle, Wallet, ArrowUpCircle, Activity, TrendingUp, TrendingDown, Trash, PlusCircle} from "lucide-react";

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
  const [transactions, setTransactions] = useState([]);
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const [uTransactionText, setUTransactionText] = useState("");
  const [uTransactionAmount, setUTransactionAmount] = useState("");
  const [uTransactionId, setUTransactionId] = useState("");
  const [isupdateTransation, setisupdateTransation] = useState(false);

  const getTransactions = async()=>{
    try {
      const res = await api.get('transactions/');
      setTransactions(res.data);
      toast.success("Transactions chargées");
    } catch (error) {
      console.error("Erreur chargement transaction, "+error);
      toast.error("Erreur chargement");

    }
  }

  const deleteTransactions = async(id)=>{
    try {
      await api.delete(`transactions/${id}/`);
      toast.success("Suppression effectuée");
      getTransactions();
    } catch (error) {
      console.error("Erreur Suppression transaction, "+error);
      toast.error("Erreur Suppression");

    }
  }

  const addTransactions = async()=>{
    setisupdateTransation(false);
    if(!text || amount=="" || isNaN(Number(amount))){
      toast.error("Remplir texte et montant");
      return
    }
    setLoading(true);
    try {
      const res = await api.post(`transactions/`,{
        text,
        amount: Number(amount)
      });
      const modal = document.getElementById('my_modal_3');
      if(modal){
        modal.close();
      }
      toast.success("Transaction ajouté avec succès");
      setText("");
      setAmount("");
      getTransactions();
    } catch (error) {
      console.error("Erreur ajout transaction, "+error);
      toast.error("Erreur ajout transaction");

    }finally{
      setLoading(false);
    }
  }
  
  const fetchTransaction = async(id)=>{
    
    const modal = document.getElementById('my_modal_4');
    if(modal){
      modal.showModal();
    }else{
      return
    }
    const updatedTransaction = transactions.filter((t)=>(t.id==id))[0];
    if(updatedTransaction){
      setUTransactionText(updatedTransaction.text||"");
      setUTransactionAmount(updatedTransaction.amount||0);
      setUTransactionId(updatedTransaction.id);
  
    }
  }

  const updatedTransaction = async(id)=>{
    if(uTransactionText==="" || !uTransactionText || !uTransactionAmount){
      toast.error("Veuiller rentrez des valeurs valides pour texte et montant");
      return
    }
    const res = await api.put(`transactions/${uTransactionId}/`,{
      text: uTransactionText,
      amount: uTransactionAmount
    });
    const modal = document.getElementById('my_modal_4');
    modal.close();
    getTransactions();
  }
  useEffect(()=>{
    getTransactions();
  },[]);
  console.log(transactions);
  const amounts = transactions.map((t)=>Number(t.amount)|| 0);
  console.log(""+amounts);
 
  const balance = amounts.reduce((acc, item)=>acc+item, 0) || 0;
  const income = amounts.filter((a)=> a>0).reduce((acc, item)=>acc+item,0) || 0;
  const expense = amounts.filter((a)=> a<0).reduce((acc, item)=>acc+item,0) || 0;
  const ratio = income > 0 ? Math.ceil(Math.min((Math.abs(expense)/income)*100, 100)) : 0;

  const formatDate = (dateString)=>{
    const d = new Date(dateString);
    return d.toLocaleDateString("fr-FR",{
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }



  return (
    <div className='w-2/3 flex flex-col gap-4'>
      <div className='flex justify-between rounded-2xl border-2 border-warning/10 border-dashed bg-warning/5 p-5'>
        <div className='flex flex-col gap-1'>
          <div className='badge badge-soft'>
            <Wallet className='w-4 h-4' />
            votre solde
          </div>
          <div className='stat-value'>
            {balance} CFA
          </div>
        </div>

        <div className='flex flex-col gap-1'>
          <div className='badge badge-soft badge-success'>
            <ArrowUpCircle className='w-4 h-4' />
            Revenu
          </div>
          <div className='stat-value'>
            {income} CFA
          </div>
        </div>

        <div className='flex flex-col gap-1'>
          <div className='badge badge-soft badge-error'>
            <ArrowDownCircle className='w-4 h-4' />
            Dépenses
          </div>
          <div className='stat-value'>
            {expense} CFA
          </div>
        </div>

      </div>
      <div className='rounded-2xl border-2 border-warning/10 border-dashed bg-warning/5 p-5'>
        <div className='flex justify-between items-center mb-1'>
          
          <div className='badge badge-soft badge-warning gap-1'>
            <Activity className='h-4 w-4' />
            Dépense vs Revenus
          </div>
          <div>
            {ratio}%
          </div>
        </div>
        <progress className='progress progress-warning w-full ' value={ratio} max={100}></progress>
      </div>

      {/* You can open the modal using document.getElementById('ID').showModal() method */}
      <button className="btn btn-warning" onClick={()=>document.getElementById('my_modal_3').showModal()}>Ajouter une transaction<PlusCircle className='w-4 h-4' /></button>
      

      <div className="overflow-x-auto rounded-2xl border-2 border-warning/10 border-dashed bg-warning/5">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>#</th>
              <th>Description</th>
              <th>Montant</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t, index)=>(
              <tr key={t.id}>
                <th className='idField' onClick={(e)=>fetchTransaction(t.id)}>{index+1}</th>
                <td>{t.text}</td>
                <td className='font-semibold flex items-center gap-2'>
                  {t.amount>0?(<TrendingUp className="text-success w-6 h-6" />):(<TrendingDown className="text-error w-6 h-6" />)}
                  {t.amount>0?`+${t.amount}`:`${t.amount}`}CFA
                </td>
                <td>{formatDate(t.created_at)}</td>
                <td>
                  <button onClick={()=>deleteTransactions(t.id)} className='btn btn-sm btn-error btn-soft' title='Supprimer'>
                    <Trash className='w-4 h-4' />
                  </button>
                </td>
              </tr>
            ))}
            
          </tbody>
        </table>
      </div>

      <dialog id="my_modal_4" className="modal backdrop-blur">
        <div className="modal-box border-2 border-warning/10 border-dashed">
          <form method="dialog">
            {/* if there is a button in form, it will close the modal */}
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
          </form>
          <h3 className="font-bold text-lg">Modifier une transaction</h3>
          <div className='flex flex-col gap-4 mt-4'>
            <div className='flex flex-col gap-2'>
              <label  className='label'>Texte</label>
              <input type="text" name='text' value={uTransactionText} onChange={(e)=>setUTransactionText(e.target.value)} className='input w-full' placeholder='Entrez le texte...' />

            </div>
            <div className='flex flex-col gap-2'>
              <label htmlFor="" className='label'>Dépense(-x) Revenu(+x)</label>
              <input type="number" name='amount' value={uTransactionAmount} onChange={(e)=>setUTransactionAmount(e.target.value===""?"":Number(e.target.value))} className='input w-full' placeholder='Entrez le montant...' />

            </div>
            <button className='w-full btn btn-warning' onClick={updatedTransaction} disabled={loading}>
              <PlusCircle className='w-4 h-4' />
              Modifier
            </button>
          </div>
        </div>
      </dialog>
      <dialog id="my_modal_3" className="modal backdrop-blur">
        <div className="modal-box border-2 border-warning/10 border-dashed">
          <form method="dialog">
            {/* if there is a button in form, it will close the modal */}
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
          </form>
          <h3 className="font-bold text-lg">Ajouter une transaction</h3>
          <div className='flex flex-col gap-4 mt-4'>
            <div className='flex flex-col gap-2'>
              <label className='label'>Texte</label>
              <input type="text" name='text' value={text} onChange={(e)=>setText(e.target.value)} className='input w-full' placeholder='Entrez le texte...' />

            </div>
            <div className='flex flex-col gap-2'>
              <label  className='label'>Dépense(-x) Revenu(+x)</label>
              <input type="number" name='amount' value={amount} onChange={(e)=>setAmount(e.target.value===""?"":Number(e.target.value))} className='input w-full' placeholder='Entrez le montant...' />

            </div>
            <button className='w-full btn btn-warning' onClick={addTransactions} disabled={loading}>
              <PlusCircle className='w-4 h-4' />
              Ajouter
            </button>
          </div>
        </div>
      </dialog>
    </div>
  )
}

export default App
