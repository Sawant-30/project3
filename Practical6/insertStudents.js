const  mysql=require('mysql2');

const connection=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'root',
    database:'aimsrdb2'
});

connection.connect((err)=> {
    if (err) throw err;
        console.log('Connected');
        
    const sql="Insert into studentsnew(studentID,student_name,date_of_birth,courseId,gender,degree,Year_passed_out) values(?,?,?,?,?,?,?)";
    
    

    const values = [6,'Harry', '2004-01-03', 1, 'Male', 'BScIT', 2025];

    connection.query(sql, values, (err, result) => {
        if (err) throw err;
        console.log("Record Inserted. Insert ID:", result.insertId);
        connection.end();
    });
});

