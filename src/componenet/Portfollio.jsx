import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import ListGroup from 'react-bootstrap/ListGroup';

let port = [
    {
        img: require("../Assets/image/Blog_02.png"),
    }
]

let list = [
    {
        head: "My name",
        small: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
        itemsmall: ["My Designation", "My skills"]
    }
]

export default function Portfollio(){
    return(
        <>
        <Container>
            <h2 className='text-center'>My Portfollio</h2>
            <Row>
        {
            port.map(frst => {
                return(
                    <>
                     <Col sm={6}>
                        <img src={frst.img}  />
                        </Col>
                    {
                        list.map(second => {
                            return(
                                <>
                                 <Col sm={6}>
                                <h2>{second.head}</h2>
                                <p>{second.small}</p>
                                <ListGroup>
                                    {
                                        second.itemsmall.map((allList, index) => {
                                            return(
                                                <>
                                                 <ListGroup.Item key={index}>{allList}</ListGroup.Item>
                                                </>
                                            )
                                        })
                                    }
                                </ListGroup>
                                 </Col>
                                </>
                            )
                        })
                    }
                    
                    </>
                )
            })
        }
               
            </Row>
        </Container>
        </>
    )
}