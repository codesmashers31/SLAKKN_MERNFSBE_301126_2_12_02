const Contact = () => {
  return (
    <>
      <section className="p-10">
        <div className="p-2 flex justify-center items-center bg-orange-300 h-100">

            <form className=""> 
                
                <div className="flex flex-col  justify-center">
                    <div className="flex gap-10 my-4 w-300 justify-center text-start items-center">
                    <label htmlFor="">Enter the Name</label>
                <input type="text" className="p-2 w-100 rounded shadow-2xl border" />
                </div>

                <div className="flex gap-10 my-4 w-300 mx-2 justify-center text-start items-center">
                    <label htmlFor="">Enter the Age</label>
                <input type="text" className="p-2 w-100 rounded shadow-2xl border" />
                </div>

                <div className="flex gap-10 my-4 w-300 justify-center items-center">
                    <label htmlFor="">Enter the Mobile</label>
                <input type="text" className="p-2 w-100 rounded shadow-2xl border" />
                </div>

                <div className="flex gap-10 w-300 justify-center items-center">
                    <label htmlFor="">Enter the Email</label>
                <input type="text" className="p-2 w-100 rounded shadow-2xl border" />
                
                
                </div>

               

               
                </div>
                <button className="bg-blue-400 mx-120 mt-20 rounded-2xl w-40 p-2">Register</button>

            </form>

        </div>
      </section>
    </>
  );
};

export default Contact;