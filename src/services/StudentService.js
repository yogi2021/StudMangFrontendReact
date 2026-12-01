import axios from "axios";

const Api_Url ="http://localhost:8080/api/students/list"

export function getAllStudent(){
    return axios.get(Api_Url)
}