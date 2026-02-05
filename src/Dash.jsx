
import React from "react";
import { useEffect, useState, useContext } from "react";
import { AuthContext } from "./AuthContext";
import axios from "axios";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import { useNavigate } from "react-router-dom";

export default function Dash() {
 
   const navigate = useNavigate();
  const [ttlc, setTtlc] = useState(0);
  const [ttld, setTtld] = useState(0);
  const { user } = useContext(AuthContext);
     const handleLogout = () => {
    alert("Logged out successfully");
    // later you can add navigate('/login')
    navigate('/');
  };
  const [unm,setUnm]=useState('')
  //onload 
     useEffect(()=>{
      setUnm(localStorage.getItem('nm'))
     alert(unm)
     },[])

   const [dshow, setDShow] = useState(false);
const dhandleClose = () => setDShow(false);
const dhandleShow = () => setDShow(true);  

//Debit
const [ddt, setDDate] = useState(0);
const [damt, setDAmt] = useState(0);
const [dnt, setDNote] = useState(0);

let dhndldt=(e)=>{setDDate(e.target.value)}
let dhndlamt=(e)=>{setDAmt(e.target.value)}
let dhndlnt=(e)=>{setDNote(e.target.value)}

//Credit
   const [show, setShow] = useState(false);
const handleClose = () => setShow(false);
const handleShow = () => setShow(true);  
const [data, setData] = useState([]);
const [dt, setDate] = useState(0);
const [amt, setAmt] = useState(0);
const [nt, setNote] = useState(0);
const [val, setVal] = useState(0);
const [id, setId] = useState(Number(localStorage.getItem("id")) || 0);
let hndldt=(e)=>{setDate(e.target.value)}
let hndlamt=(e)=>{setAmt(e.target.value)}
let hndlnt=(e)=>{setNote(e.target.value)}
  const [opbl,setOpbal]=useState(0)
    let opbal=()=>{
      axios.get("https://codingshika.com/APP/EXP/opbal_list.php?uid="+id)
      .then(res=>{
        if(res.data.posts.status==200){
          console.log(res.data)
          setOpbal(res.data.posts.post[0]['OPBAL'])
        }else{
          alert("Error")
        }
      })
    }

 let tran=()=>{
      axios.get("https://codingshika.com/APP/EXP/transaction_list.php?uid="+id)
      .then(res=>{
        if(res.data.posts.status==200){
          console.log(res.data)
          setData(res.data.posts.post)
          const totalc = res.data.posts.post.reduce((sum, item) => sum + Number(item.CREDIT), 0);
          setTtlc(totalc)
          const totald = res.data.posts.post.reduce((sum, item) => sum + Number(item.DEBIT), 0);
          setTtld(totald)
        }else{
          alert("Error")
        }
      })
    }



let credit=()=>{
   
  
    axios.post("https://codingshika.com/APP/EXP/insert_credit.php?date="+dt+"&note="+nt+"&debit="+val+"&credit="+amt+"&uid="+id)
    .then(res=>{
      if(res.data.posts.status=="200"){
        alert("Credit Success..!")
        opbal()
         tran()
        setShow(false)
      }else{
        alert("Failed..!")
         setShow(false)
      }
    })
 }


let debiit=()=>{
    
    axios.post("https://codingshika.com/APP/EXP/insert_debit.php?date="+ddt+"&note="+dnt+"&debit="+damt+"&credit="+val+"&uid="+id)
    .then(res=>{
      if(res.data.posts.status=="200"){
        alert("Debit Success..!")
        opbal()
         tran()
        setDShow(false)
      }else{
        alert("Failed..!")
         setDShow(false)
      }
    })
 }


    
  // //onload 
      useEffect(()=>{
        
         tran()
        opbal()
        
   
      },[])


  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar bg-white shadow-sm rounded-pill px-4 mx-3 mt-3 sticky-top">
        <b>Welcome, {unm} 👋</b>
        <button
          onClick={handleLogout}
          className="btn btn-outline-danger rounded-pill"
        >
          Logout
        </button>
      </nav>

      {/* DASHBOARD */}
      <div className="container mt-4">
        <div className="row g-4">

          {/* OPBAL – PREMIUM CARD */}
          <div className="col-md-6">
            <div
              className="p-4 h-100 rounded-4 position-relative overflow-hidden text-white"
              style={{
                background:
                  "linear-gradient(135deg, rgba(20,30,48,0.95), rgba(36,59,85,0.95))",
                backdropFilter: "blur(8px)",
                boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "-40%",
                  right: "-20%",
                  width: "80%",
                  height: "200%",
                  background:
                    "linear-gradient(120deg, rgba(255,255,255,0.15), transparent)",
                  transform: "rotate(20deg)",
                }}
              />

              <div className="position-relative">
                <small className="text-uppercase text-muted">
                  Opening Balance
                </small>

                <h1 className="fw-bold mt-2 mb-4">
                  ₹ {Number(opbl).toLocaleString()}
                </h1>

                <div className="d-flex justify-content-between align-items-end">
                  <div>
                    <small className="text-muted">Card Holder</small>
                    <h6 className="mb-0">{unm}</h6>
                  </div>
                  <div className="text-end">
                    <small className="text-muted">Valid Thru</small>
                    <h6 className="mb-0">11/29</h6>
                  </div>
                </div>

                <div className="mt-3 d-flex gap-2">
                  <span className="badge bg-danger rounded-circle">&nbsp;</span>
                  <span className="badge bg-warning rounded-circle">&nbsp;</span>
                  <span className="badge bg-success rounded-circle">&nbsp;</span>
                </div>
              </div>
            </div>
          </div>

          {/* CREDIT */}
          <div className="col-md-3">
            <div
              className="card shadow text-white p-3 rounded-4 text-center"
              style={{
                background: "linear-gradient(135deg,#11998e,#38ef7d)",
              }}
            >
              <h6>Total Credit</h6>
              <h2>₹ {ttlc}</h2>
              <button
                onClick={handleShow}
                className="btn btn-light btn-sm mt-2"
              >
                ➕ Add Credit
              </button>
            </div>
          </div>

          {/* DEBIT */}
          <div className="col-md-3">
            <div
              className="card shadow text-white p-3 rounded-4 text-center"
              style={{
                background: "linear-gradient(135deg,#ff416c,#ff4b2b)",
              }}
            >
              <h6>Total Debit</h6>
              <h2>₹ {ttld}</h2>
              <button
                onClick={dhandleShow}
                className="btn btn-light btn-sm mt-2"
              >
                ➖ Add Debit
              </button>
            </div>
          </div>
        </div>

        {/* TRANSACTIONS */}
        <div className="card mt-4 shadow rounded-4">
          <div className="card-body">
            <h5>Transaction History</h5>
            <table className="table table-hover align-middle mt-3">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Note</th>
                  <th>Debit</th>
                  <th>Credit</th>
                  <th>Balance</th>
                </tr>
              </thead>
              <tbody>
                {data.map((i) => (
                  <tr key={i.T_ID}>
                    <td>{i.DATE}</td>
                    <td>{i.NOTE}</td>
                    <td style={{ color: "red" }}>{i.DEBIT}</td>
                    <td style={{ color: "green" }}>{i.CREDIT}</td>
                    <td>{i.CLBAL}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* CREDIT MODAL */}
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add Credit</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Control type="date" onChange={(e) => setDate(e.target.value)} />
          <br />
          <Form.Control
            type="number"
            onChange={(e) => setAmt(e.target.value)}
            placeholder="Amount"
          />
          <br />
          <Form.Control
            type="text"
            onChange={(e) => setNote(e.target.value)}
            placeholder="Note"
          />
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={credit}>Save</Button>
        </Modal.Footer>
      </Modal>

      {/* DEBIT MODAL */}
      <Modal show={dshow} onHide={dhandleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add Debit</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Control type="date" onChange={(e) => setDDate(e.target.value)} />
          <br />
          <Form.Control
            type="number"
            onChange={(e) => setDAmt(e.target.value)}
            placeholder="Amount"
          />
          <br />
          <Form.Control
            type="text"
            onChange={(e) => setDNote(e.target.value)}
            placeholder="Note"
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={debiit}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
