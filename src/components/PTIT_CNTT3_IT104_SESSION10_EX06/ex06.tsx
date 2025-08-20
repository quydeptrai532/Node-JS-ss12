import { Component } from 'react'
import Menu from './Menu'
import Main from './Main'
import Footer from './Footer'
import Head from './Header'

export default class Ex06 extends Component {
    render() {
        return (
            <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
                <Head></Head>
                <div style={{ display: "flex", flex: 1 }}>
                    <Menu></Menu>
                    <div style={{ flex: 1, display: "flex", padding: "20px", background: "#f3f4f6", flexDirection: "column" }}>
                        <Main></Main>
                        <Footer></Footer>
                    </div>
                </div>
            </div>
        )
    }
}