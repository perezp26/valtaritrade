import Image from 'next/future/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import styles from '../styles/header.module.css'
import Navbar from './navbar'

const Header = () => {

    const router = useRouter();

  return (
    <header className={ `${ styles.header}` }>
        
    </header>
  )
}

export default Header