import React  from 'react'
import { useState } from 'react';
import '../styles/Style.css';

function CustomerInfo() {
    const [customers, setCustomers] = useState([]);
    const [customerID, setCustomerID] = useState('');
    const [customerName, setCustomerName] = useState('');
    const [customerPay, setCustomerPay] = useState('');
    const [customerBuy, setCustomerBuy] = useState('');

    const handleAddCustomer = () => {
    if (customerID.trim() !== '' && customerName.trim() !== '' 
    && customerPay.trim() !== '' && customerBuy.trim() !== '') { 
      customers.push({
				customerID: customerID,
				customerName: customerName,
				customerPay: customerPay,
        customerBuy: customerBuy,
			});
      setCustomerID("");
			setCustomerName("");
			setCustomerPay("");
      setCustomerBuy("");

      setCustomers([...customers]); // Add the new item to the list
     
    }
  };

  // Function to handle removing an item
  const handleRemoveCustomer = (id) => {
    setCustomers(customers.filter((customer) => customer.customerID !== id)); // Filter out the item to be removed
  };
  return (
<div> 
  <h1>Customer List</h1>
  <div className = 'container'>
       <input
        type="number"
        value={customerID}
        onChange={(e) => setCustomerID(e.target.value)}
        placeholder="Customer ID "
      />
<br/>
      <input
        type="text"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
        placeholder="Customer Name"
      />
      <br/>
      <input
        type="text"
        value={customerPay}
        onChange={(e) => setCustomerPay(e.target.value)}
        placeholder="Sales"
      />
      <br/>
        <input
        type="number"
        value={customerBuy}
        onChange={(e) => setCustomerBuy(e.target.value)}
        placeholder="Purchases"
      />
      <br/>
      <button onClick={handleAddCustomer}>Add Customer</button>
      <br/><br/>

      {/* Displaying the List of Items */}
	
				<table border='1' align="center">
					<thead>
						<tr>
							<th>Customer ID</th>
							<th>Customer Name </th>
							<th>Customer Pay </th>
              <th>CustomerBuy</th>
              <th>Action </th>
						</tr>
					</thead>
					<tbody>
           {customers.map(customer => (
              <tr key={customer.id}>
                <td>{customer.customerID}</td> 
                <td>{customer.customerName}</td>
                <td>{customer.customerPay}</td>
                <td>{customer.customerBuy}</td>
                <td>
                  <button onClick={() => handleRemoveCustomer(customer.customerID)}>Delete</button>
                </td>
              </tr>
            ))} 
</tbody>
</table>
</div>   
    </div>
 
  )
}
export default CustomerInfo
