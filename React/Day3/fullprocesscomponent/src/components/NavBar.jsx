import logo from '../assets/download.svg'
const NavBar = () => {
  return (
    <>
      <div className="bg-purple-700 z-10  p-3 shadow-2xl flex justify-between items-center">
        <div className='mx-15'>
            <img src={logo} alt="logo" className='w-10' />
        </div>
        <div className='flex gap-15 mx-15 text-white'>
            <a href="">Home</a>
            <a href="">Box</a>
            <a href="">Products</a>
        </div>
      </div>
    </>
  );
};

export default NavBar;