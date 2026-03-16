import logo from '../../public/favicon.svg';

const now = new Date();

export default function Header() {
  return (
    <header>
      <img src={logo} alt ={"Result"}/>
      {/* <h3> Logo</h3> */}

      <span>here time now: {now.toLocaleTimeString()}</span>
    </header>
  );
}
