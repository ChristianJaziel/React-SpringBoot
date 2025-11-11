import { getInvoice } from "../../services/getInvoice";

export const Invoice = () => {
    const invoice = getInvoice();
    const {id,name,client} = invoice[0];
    const {name:clientName, lastName, address,} = client;
    const {country, city, street, number} = address;
    console.log(invoice);
    return (
        <>
            <div className="flex  mx-3 gap-3 w-full flex-col">
                <h1 className="border-2 border-gray-600 rounded-md flex justify-center">
                    Test Invoice
                </h1>


                <div className="flex  gap-0 w-full">

                    <div className="w-50 flex  justify-center flex-col">
                        <h2 className="border-2 border-purple-400 rounded-lg flex justify-center">
                            Invoice Data
                        </h2>
                        <div className="flex flex-col">
                            <label>{id}</label>
                            <label>{name}</label>
                        </div>
                    </div>
                    
                    <div className="w-50">
                        <div className="w-50 flex  justify-center flex-col">
                            <h2 className="border-2 border-purple-400 rounded-lg flex justify-center">
                                Client Data
                            </h2>
                            <div className="flex flex-col">
                                <label htmlFor="">Name: {clientName}</label>
                                <label htmlFor="">Last Name: {lastName}</label>
                                <label>Country {country}</label>
                                <label>City {city}</label>
                                <label>Street {street}</label>
                                <label>Number {number}</label>
                            </div>
                        </div>
                    </div>
                </div>


            </div>
        </>
    );
};
