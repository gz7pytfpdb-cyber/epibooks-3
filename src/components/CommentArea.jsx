import { Component } from "react";
import CommentList from "./CommentList";
import AddComment from "./AddComment";
import Loading from "./Loading";
import Error from "./Error";
const Key =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTczM2Q0Njg1ZTNiMTAwMTViNWVkOTAiLCJpYXQiOjE3NzA2NDg4NjEsImV4cCI6MTc3MTg1ODQ2MX0.p3ueEJAAxQVdNUKH90FVE3o43Qxm0aSMAtlG9CzPfoc";

class CommentArea extends Component {
  state = {
    comments: [],
    isLoading: true,
    isError: false,
  };

  componentDidMount = async () => {
    try {
      let response = await fetch("https://striveschool-api.herokuapp.com/api/comments/" + this.props.selAsin, {
        headers: {
          Authorization: "Bearer " + Key,
        },
      });
      console.log(response);
      if (response.ok) {
        let comments = await response.json();
        this.setState({ comments: comments, isLoading: false, isError: false });
      } else {
        this.setState({ isLoading: false, isError: true });
      }
    } catch (error) {
      console.log(error);
      this.setState({ isLoading: false, isError: true });
    }
  };
  componentDidUpdate = async (prevprops, prevstate) => {
    if (prevprops.selAsin !== this.props.selAsin) {
      try {
        let response = await fetch("https://striveschool-api.herokuapp.com/api/comments/" + this.props.selAsin, {
          headers: {
            Authorization: "Bearer " + Key,
          },
        });
        if (response.ok) {
          let comments = await response.json();
          this.setState({ comments: comments, isLoading: false, isError: false });
        } else {
          this.setState({ isLoading: false, isError: true });
        }
      } catch (error) {
        console.log(error);
        this.setState({ isLoading: false, isError: true });
      }
    }
  };

  render() {
    return (
      <div className="text-center">
        {this.state.isLoading && <Loading />}
        {this.state.isError && <Error />}
        <AddComment asin={this.props.asin} />
        <CommentList commentsToShow={this.state.comments} />
      </div>
    );
  }
}

export default CommentArea;
