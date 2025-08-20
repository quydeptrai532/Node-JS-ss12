import Header from './Header';
import Navigation from './Navigatation';
import Container from './Container';

export default function PTIT_CNTT03_IT104_Session12_Bai07() {
    return (
        <>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
                <Header />
                <Navigation />
            </div>
            <Container />
        </>
    );
}