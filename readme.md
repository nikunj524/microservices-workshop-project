//serive-registry(main server)

=> run server that all service run 

=> how to run project 

    mvn spring-boot:run


//api-gateway

=> this is entry point of the e very api


// student-service

=> test api

    1. get api(static data)

        => all student information
            http://localhost:8081/students

        => only one student information
            http://localhost:8081/students/1


// course-service

=> test api

    1. get api(static data)

        => all course information
            http://localhost:8082/courses
        
    2. post api(static student data)
        => only one student enroll course 
            http://localhost:8082/courses/1/enroll/1


// analytics-service (nodejs)

=> how to run project 

    npm run dev 

=> test api

    1. get api

    => simple information 
        http://localhost:5000

    => student and course details 
        http://localhost:5000/report




    
