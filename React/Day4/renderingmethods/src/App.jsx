// const App = () => {
 
// const title = "Dhanush"
// const year = 4000

// const isActive = true

// const isnull = 1000

//   return (
//     <>
//      <section>
//        <div>
//          <h2>
//           This is the process starting {title} at the main process in the process of the main 2000 

//          </h2>
//          <p>
//           Lorem ipsum, dolor sit amet consectetur adipisicing elit. Praesentium, veniam harum, alias deleniti blanditiis facere officiis {year} consequuntur corrupti provident adipisci quasi fuga tempora ipsa {title} quam voluptate, voluptates aut eius nesciunt.
//           Aut maiores distinctio placeat veniam autem sequi, iste, vel earum voluptas, harum laudantium nostrum a voluptatibus tempore enim voluptatem culpa quam dicta expedita. Provident repudiandae voluptate, labore debitis sint iusto?
//           Eius cupiditate deleniti inventore {title} nemo minus beatae, sit neque modi delectus architecto natus quam, odio et molestias ducimus deserunt accusantium. Inventore nemo repellat quidem magnam quod sapiente facilis dicta placeat?
//           Itaque illo atque nemo repudiandae deleniti tempora accusamus magni quae porro molestias fuga delectus eum voluptates, ea aliquid recusandae consequatur, beatae assumenda et. At iure voluptatum perferendis.{year} Et, minus ex.
//           Quibusdam, nobis repellendus. Nisi {title} rerum quisquam maiores labore. Rerum, laborum veniam ab molestiae ipsa assumenda nesciunt minus eaque debitis dolor inventore voluptate similique iste rem nulla esse sed temporibus harum?
//           Quasi odit aliquam mollitia dolore iste distinctio nulla quia officiis ipsam quos dignissimos aut nemo eligendi repellendus, esse assumenda ab quis voluptatem voluptatum! Autem molestiae voluptate possimus perspiciatis, animi eveniet!
//           Fugiat tempora expedita nobis unde quasi sint {year} laborum ab non veniam temporibus tempore esse, facilis maiores consectetur {title} nisi quo aut praesentium dolorem ad aspernatur voluptates! Veritatis velit alias et laudantium!
//           Sit, beatae enim soluta mollitia dolorem optio deserunt sapiente autem architecto facilis ea, unde explicabo voluptas! Id nemo quam eum placeat corrupti dolorum, quasi, voluptatibus atque totam animi neque magni? {year}
//           Corrupti, eius possimus. Rerum velit porro fugiat laboriosam saepe ex quo at culpa consequatur, odio, et eius dolorum nemo earum adipisci quos blanditiis esse cumque, asperiores recusandae qui {year} dolorem {title} delectus.
//           Rerum totam reprehenderit, iusto qui obcaecati laborum expedita accusantium nam optio itaque esse voluptate {year} temporibus officia aliquid quasi, deserunt consequatur modi nihil error iure eaque sint ullam quod 2000 officiis. Sapiente.
//          </p>
         
//                 </div>
//       </section>   


//       <section>
//         <div>
//           <h2>
//             {isActive && <p>This is Para</p>}
//             <button>{isActive?"Dark":"Light"}</button>
//             <button>{isnull??"New Button"}</button>
//           </h2>
//         </div>
//         </section> 
//     </>
//   );
// };

// export default App;


const App = () => {

 const arr = [1,2,3,4,5,6,7]

 const obj = {name:"React",subject:"Node",file:3000}


 const arrobj = [{name:"React",subject:"Node",file:3000},{name:"HTML",subject:"HTML",file:2000},{name:"React 2",subject:"Node 1",file:5000},{name:"React 3",subject:"Node 4",file:5000}]


 let fileter = [...arrobj]


 fileter = fileter.filter((e)=>e.file>2000)

 console.log(fileter);


 const datas = fileter.reduce((a,c)=>a+c.file,0)
 
 console.log(datas);

 const findDatas = fileter.find((e,i)=>i===2)

 console.log(findDatas);
 
 

  return (
    <>
      <div>
        {arr.map((e,i)=>(
          <div key={i}>
          <p >{e}</p>
          <button>{e}</button>
          </div>
        ))}
      </div>

      <div>
          <div>
            <h1>{obj.name}</h1>
            <p>{obj.file}</p>
            <p>{obj.subject}</p>
          </div>
      </div>


      <div>
        {fileter.map((e,i)=>(
          <div key={i}>
            <h2>{e.name}</h2>
            <p>{e.subject}</p>
            <p>{e.file}</p>
          </div>
        ))}
      </div>

      <h2>
        {datas}
      </h2>

      <div>
        <h2>{findDatas.name}</h2>
        <p>{findDatas.file}</p>
      </div>
    </>
  );
};

export default App;