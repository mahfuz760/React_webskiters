import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import bannerabt from "../Assets/image/slider_01.png";

export default function(){
    return(
        <>
        <section className='about'>
     <Container>
        <div className="mid-head text-center mb-4">
        <h2>About Us</h2>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quo ad, </p>
        </div>
      <Row>
        <Col xs={12} md={6}><img src={bannerabt} className='banner' /></Col>
        <Col xs={12} md={6}>
            <h4>Lorem ipsum dolor sit</h4>
            <p className='mb-3'> Eos quas cupiditate debitis aspernatur pariatur quod reprehenderit eveniet totam saepe, quia minima modi delectus dolor. Ut voluptate maxime modi unde inventore!</p>
            <p> Natus consequatur fuga quos, distinctio id sequi repellat rem quasi nemo, obcaecati, pariatur incidunt eius alias nihil labore illum quam eos a? Natus consequatur fuga quos, distinctio id sequi repellat rem quasi nemo, obcaecati, pariatur incidunt eius alias nihil labore illum quam eos a?</p>
        </Col>
      </Row>
    </Container>
    </section>
    </>
    );
}