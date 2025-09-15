import { useEffect, useState } from "react"
import Swal from "sweetalert2";

const ProveedorCRUD = () =>{

const[proveedores, setProveedores] = useState([]);
const[formulario, setFormulario] = useState({
nombre: '',
direccion: '',
telefono: '',
contacto: '',
pais: ''
});

const[modoedicion, setModoedicion] =useState(false);
const[indiceEditar, setIndiceEditar] = useState(null);

useEffect(() =>{
const guardarDatos = localStorage.getItem('proveedores');
if(guardarDatos){
setProveedores(JSON.parse(guardarDatos));

}


}, []);

useEffect(() =>{
localStorage.setItem('proveedores', JSON.stringify(proveedores));

}, [proveedores]); 

const manejarCambio = (e) =>{
const{name, value} = e.target;
setFormulario({...formulario, [name]: value});

};

const manejarSubmit = (e) =>{
e.preventDefault();
if(Object.values(formulario).some(val => val.trim() ==='')){
Swal.fire({
title: "todos los campos son requeridos",
icon: "warning"

});
return;


}

if(modoedicion){
const copia = [...proveedores];
copia[indiceEditar] = formulario;
setProveedores(copia);
Swal.fire({
text: "Proveedor actaulizado con exito",
icon: "warning"

});


}else{

setProveedores([...proveedores, formulario]);
Swal.fire({
text: "Proveedor agregado con exito",
icon: "success"

});
}

setFormulario({
nombre: '',
direccion: '',
telefono: '',
contacto: '',
pais: ''

});
setModoedicion(false);
setIndiceEditar(null);
};

const editarProveedor = (index) =>{
setFormulario(proveedores[index]);
setModoedicion(true);
setIndiceEditar(null);
};

const eliminarProveedor = (index) => {
if(Window.confirm('Estas seguro que quieres eliminar este proveedor')){
const copia = [...proveedores];
copia.splice(index, 1);
setProveedores(copia);

Swal.fire({
text: "Proveedor eliminado",
icon: "success"
});
}


}

}; 

export default ProveedorCRUD