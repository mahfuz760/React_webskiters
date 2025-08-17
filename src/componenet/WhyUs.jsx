import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import ListGroup from 'react-bootstrap/ListGroup';

var pricing = [
    {
        id: 1,
        img : require("../Assets/image/icon-01.png"),
        head: "Icon 01",
        para: [ "dolor sit amet", "consectetur", "adipisicing elit", "Voluptatibus", "tempora nulla ea",  "Quas doloremque facilis"],
        link : "https://react-bootstrap.netlify.app/docs/components/carousel"
    },
    {
        id: 2,
        img : require("../Assets/image/icon-02.png"),
        head: "Icon 02",
        para: [ "Voluptatibus", "tempora nulla ea", "cupiditate ipsam", "amet totam reprehenderit", "Quas doloremque facilis"],
        link : "https://react-bootstrap.netlify.app/docs/components/carousel"
    },
    {
        id: 3,
        img : require("../Assets/image/icon-03.png"),
        head: "Icon 03",
        para: ["Lorem ipsum", "dolor sit amet", "consectetur", "adipisicing elit", "Quas doloremque facilis"],
        link : "https://react-bootstrap.netlify.app/docs/components/carousel"
    },
    {
        id: 4,
        img : require("../Assets/image/icon-04.png"),
        head: "Icon 04",
        para: ["Lorem ipsum", "dolor sit amet", "consectetur", "adipisicing elit", "Voluptatibus", "tempora nulla ea", "cupiditate ipsam", "amet totam reprehenderit", "Quas doloremque facilis"],
        link : "https://react-bootstrap.netlify.app/docs/components/carousel"
    },
]


export default function WhyUs(){
    return(
        <>
    <section className='about why'>
     <Container>
        <div className="mid-head text-center mb-4">
        <h2>Why Us</h2>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quo ad, </p>
        </div>
      <Row>
        {
            pricing.map(data => {
                return(
                    <>
                <Col sm={4} key={data.id}>
                     <div className="box-wrapper text-center">
                        <img src={data.img} alt="img"/>
                        <h2>{data.head}</h2>
                       <ListGroup>
                        {
                            data.para.map((paras, index) => {
                                
                                return(
                                    <>
                                    <ListGroup.Item key={index}>{paras}</ListGroup.Item>
                                    </>
                                )
                            })
                        }
                            
                            </ListGroup>

                        <a href={data.link} className='btn'>Read more</a>
                     </div>
                    </Col>
                    </>
                )
            })
        }

       {/* { boxData.map(data => {
        return(
             <Col xs={12} md={3} key={data.id}>
            <div className="box-wrapper text-center">
                <div className="img-icon"><img src={data.img} /></div>
                <h2>{data.head}</h2>
                    <ListGroup>
                       {
                        boxData.para.map((para, index) => {
                    return(
                         <ListGroup.Item key={index}>{para}</ListGroup.Item>
                    )
                    })
                       }
                        </ListGroup>
                <a href='{data.link}'>Read More</a>
            </div>
        </Col>
        )
        })
        } */}

       
      </Row>
      </Container>
      </section>
        </>
    )
}