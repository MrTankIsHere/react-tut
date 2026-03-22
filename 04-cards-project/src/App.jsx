import React from 'react'
import Card from './components/Card'
import User from './components/User'


const App = () => {
  
  // const arr = [10, 20, 30, 40]
  
  // const arr = [ 
  //   {
  //     user: "Bhautik",
  //     age: 24
  //   } , 
  //   {
  //     user: "Aarav",
  //     age: 26
  //   } , 
  //   {
  //     user: "Urvi",
  //     age: 16
  //   } 
  // ]

  // console.log(arr);
  
  // arr.map((elem)=>{
  //   console.log(elem);
  // })
  // arr.map((elem)=>{
  //   console.log(elem.user);
  // })
  // arr.map((elem)=>{
  //   console.log(elem.age);
  // })


    const jobOpenings = [
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAel73XxRrOwTx8yGLTOvVpoqkLUELbaRSLg&s",
      companyName: "Meta",
      datePosted: "5 days ago",
      post: "Frontend Software Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$45/hour",
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://e7.pngegg.com/pngimages/832/502/png-clipart-amazon-logo-text-brand-amazon-text-service-thumbnail.png",
      companyName: "Amazon",
      datePosted: "2 weeks ago",
      post: "Backend Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$50/hour",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://substackcdn.com/image/fetch/$s_!G1lk!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ed3d547-94ff-48e1-9f20-8c14a7030a02_2000x2000.jpeg",
      companyName: "Apple",
      datePosted: "10 days ago",
      post: "iOS Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$70/hour",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456",
      companyName: "Netflix",
      datePosted: "1 week ago",
      post: "Cloud Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$80/hour",
      location: "Remote, India"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/500px-Google_%22G%22_logo.svg.png ",
      companyName: "Google",
      datePosted: "3 days ago",
      post: "Machine Learning Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$75/hour",
      location: "Gurgaon, India"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEAqP8No_nw1fowHY2AGMpAaKxhfDryTBidQ&s",
      companyName: "Microsoft",
      datePosted: "4 weeks ago",
      post: "DevOps Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$55/hour",
      location: "Noida, India"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvkRmsL7mAkXKS19fL0lQAMsck4AjD1WZy4Q&s",
      companyName: "NVIDIA",
      datePosted: "6 days ago",
      post: "AI Research Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$85/hour",
      location: "Pune, India"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0sYXeIVDVKMwpoYJh-dtKXdnylp4I1Tb7Jw&s",
      companyName: "Tesla",
      datePosted: "8 weeks ago",
      post: "Embedded Systems Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$65/hour",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://i.pinimg.com/736x/56/3a/a2/563aa2189ef92dc242a7db5b91078804.jpg",
      companyName: "Adobe",
      datePosted: "9 days ago",
      post: "UI/UX Engineer",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: "$40/hour",
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5kwI02S7FEQbyWecoX7Tuzh3dzw2S_cyqUw&s",
      companyName: "Oracle",
      datePosted: "12 days ago",
      post: "Database Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$60/hour",
      location: "Chennai, India"
    }
  ];


  return (
    <div className='parent'>

      {
        jobOpenings.map( (elem, idx) => {
          return <div key={idx}>
              < Card brandLogo={elem.brandLogo} company={elem.companyName} posted={elem.datePosted} jobPost={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location} />
          </div>
        })
      }  


      {/* {arr.map((elem) =>{
        return elem + " "
      })} */}

      {/* {arr.map(() =>{
        return "hello "
      })} */}

      {/* <User name={arr[0]}/>      
      <User name={arr[1]}/>      
      <User name="Aarav"/>      
      <User name="Urvis"/>       */}

    </div>
  )
}

export default App