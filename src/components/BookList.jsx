import { Component } from "react";
import SingleBook from "./SingleBook";
import { Col, Form, Row } from "react-bootstrap";
import CommentArea from "./CommentArea";
let NewAsin = null;

class BookList extends Component {
  state = {
    searchQuery: "",
    BookAsin: null,
  };
  setAsin = (asin) => {
    this.setState({
      BookAsin: asin,
    });
  };
  componentDidUpdate(PrevProps, PrevState) {
    if (PrevState.BookAsin !== this.state.BookAsin) {
      NewAsin = this.state.BookAsin;
    }
  }
  render() {
    return (
      <>
        <Row className="justify-content-center mt-5">
          <Col xs={12} md={4} className="text-center">
            <Form.Group>
              <Form.Control
                type="search"
                placeholder="Cerca un libro"
                value={this.state.searchQuery}
                onChange={(e) => this.setState({ searchQuery: e.target.value })}
              />
            </Form.Group>
          </Col>
        </Row>
        <Row className="g-2 mt-3">
          <Col xs={12} md={6} className="row">
            {this.props.books
              .filter((b) => b.title.toLowerCase().includes(this.state.searchQuery))
              .map((b) => (
                <Col xs={12} md={6} key={b.asin}>
                  <SingleBook book={b} setAsin={this.setAsin} />
                </Col>
              ))}
          </Col>
          <Col xs={12} md={6}>
            <CommentArea selAsin={NewAsin} />
          </Col>
        </Row>
      </>
    );
  }
}

export default BookList;
