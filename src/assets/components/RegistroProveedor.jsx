import ProveedorCRUD from "../hooks/UseproveedorRegistro"


const RegistroProveedor = () =>{

const{
formulario,
manejarCambio,
manejarSubmit,
modoedicion,
proveedores,
editarProveedor,
eliminarProveedor,
} = ProveedorCRUD()

return(
<div style={{padding: '20px', fontFamily: 'Arial'}}>
<h2>Registro de proveedores</h2>

<form onSubmit={manejarSubmit} > 
<input name="nombre" className="form-control" placeholder="Nombre" value={formulario.nombre} onChange={manejarCambio} />
<input name="direccion" className="form-control" placeholder="Direccion" value={formulario.direccion} onChange={manejarCambio} />
<input name="telefono" className="form-control" placeholder="Telefono" value={formulario.telefono} onChange={manejarCambio} />
<input name="contacto" className="form-control" placeholder="Contacto" value={formulario.contacto} onChange={manejarCambio} />
<input name="pais" className="form-control" placeholder="Pais" value={formulario.pais}  onChange={manejarCambio}/>

<button type="submit" style={{marginLeft: '10px'}}>{modoedicion ? 'Actualizar' : 'Agregar'}</button>





</form>

<h3>Lista de proveedores</h3>
{proveedores.length > 0 ?(
<table border={"1"} cellPadding={"8"}>
<thead>
<tr>
<th>Nombre</th>
<th>Direccion</th>
<th>Telefono</th>
<th>Contacto</th>
<th>Pais</th>

</tr>



</thead>

<tbody>
{proveedores.map((prov, index) =>(
<tr key={index}>
<td>{prov.nombre}</td>
<td>{prov.direccion}</td>
<td>{prov.telefono}</td>
<td>{prov.contacto}</td>
<td>{prov.pais}</td>
<button type="submit" className="btn btn-secondary" onClick={() => editarProveedor(index)}>Editar</button>
<button type="submit" className="btn btn-danger" onClick={() => eliminarProveedor(index)}>Eliminar</button>
</tr>




))}

</tbody>

</table>
) : (
<p>No hay proveedores registrados</p>




)}

</div>


)


} 

export default RegistroProveedor