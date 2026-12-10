const Students = () => {
  return (
    <>
      <h1>Thsi is Studenst</h1>
      <Images/>
    </>
  );
};

export default Students;


import imageone from '../assets/images/1.png'
import imagetwo from '../assets/images/2.png'
import NewComponents from './NewComponents';
const Images = () => {

    return (<>
    
        <div style={{display:"flex",gap:"20px"}}>
            <img src={imageone} width={550} alt="" />
        <img src={imagetwo} width={550} alt="" />
        </div>
    <NewComponents/>


   <button >Price</button>




    </>)
  
};