import React, { Component } from 'react'
import NewsItem from './NewsItem'

export class News extends Component {
  render() {
    return (
      <div className= "conatiner my-3">
        <h2>NewsMonkey - Top Headlines</h2>
       <div className="row">
         
         <div className="col-md-4">
          <NewsItem title="myTitle" description="myDesc" imageUrl="http://www.espncricinfo.com/story/_/id/29103103/pcb-hands-umar-akmal-three-year-ban-all-cricket" newsUrl="todo"/>
         </div>
         <div className="col-md-4">
          <NewsItem title="myTitle" description="myDesc" imageUrl="http://www.espncricinfo.com/story/_/id/29103103/pcb-hands-umar-akmal-three-year-ban-all-cricket"/>
         </div>
         <div className="col-md-4">
          <NewsItem title="myTitle" description="myDesc" imageUrl="http://www.espncricinfo.com/story/_/id/29103103/pcb-hands-umar-akmal-three-year-ban-all-cricket"/>
         </div>
         
        </div>
      </div>
    )
  }
}

export default News
