import React from 'react'
import { Button } from 'primereact/button';

const Navbar = () => {
  return (
    <>

    <div>
        <h1>Store Management </h1>
          
            

        <div className="card flex flex-wrap justify-content-center gap-3">
            <Button label="Primary" />
            <Button label="Secondary" severity="secondary" />
            <Button label="Success" severity="success" />
            <Button label="Info" severity="info" />
            <Button label="Warning" severity="warning" />
            <Button label="Help" severity="help" />
            <Button label="Danger" severity="danger" />
        </div>

    </div>
    </>
    
  )
}

export default Navbar
