import Head from 'next/head'

import Header from './header'
import Footer from './footer'
const Layout = ({children, titulo = '', description = 'exportaciones, importaciones, barcos, contenedores, mexico, estados unidos, mx, usa'}) => {
  return (
        <>
            <Head>
                <title >{ `Valtaritrade - ${ titulo }`}</title>
                <meta name="description" content={ description } />
            </Head>
            <Header />
              {children}
            {/* <Footer />     */}
        </>
  ) 
}

export default Layout