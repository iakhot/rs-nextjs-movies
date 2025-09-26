import logo from '@/public/react.svg';
import Image from 'next/image';
import './loader.module.css';

function Loader(props: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div {...props}>
      <Image
        src={logo}
        data-testid="loader"
        className="logo react"
        aria-label="Loading results"
        alt="React logo"
      />
    </div>
  );
}

export default Loader;
