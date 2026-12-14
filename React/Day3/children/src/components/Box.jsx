const Box = ({children}) => {
  return (
    <>
      <div style={{backgroundColor:"red"}}>
        {children}
      </div>
    </>
  );
};

export default Box;