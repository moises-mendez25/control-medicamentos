import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Recepciones = () => {
  const [recepciones, setRecepciones] = useState([]);
  const [recepcionesToShow, setRecepcionesToShow] = useState([]);
  const [productos, setProductos] = useState([]);
  const [proveedores, setProveedores] = useState([]);
  const [form, setForm] = useState({
    fechaHoraRecepcion: '',
    numeroFactura: '',
    cantidad: '',
    lote: '',
    registroInvima: '',
    fechaVencimiento: '',
    descripcionEstado: '',
    productoId: '',
    proveedorId: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [searchId, setSearchId] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Fetch all data in parallel to populate the tables and dropdowns
      const [recepcionesResponse, productosResponse, proveedoresResponse] = await Promise.all([
        axios.get('http://localhost:3001/recepciones'),
        axios.get('http://localhost:3001/productos'),
        axios.get('http://localhost:3001/proveedores')
      ]);
      setRecepciones(recepcionesResponse.data);
      setRecepcionesToShow(recepcionesResponse.data);
      setProductos(productosResponse.data);
      setProveedores(proveedoresResponse.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSearch = async () => {
    try {
      const response = await axios.get(`http://localhost:3001/recepciones/${searchId}`);
      if (response.data) {
        setRecepcionesToShow([response.data]);
      } else {
        setRecepcionesToShow([]);
      }
    } catch (error) {
      console.error('Error fetching single recepcion:', error);
      setRecepcionesToShow([]);
    }
  };

  const showAllRecepciones = () => {
    setRecepcionesToShow(recepciones);
    setSearchId('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const dataToSend = {
        ...form,
        cantidad: Number(form.cantidad),
        productoId: Number(form.productoId),
        proveedorId: Number(form.proveedorId),
      };
      
      if (editingId) {
        await axios.put(`http://localhost:3001/recepciones/${editingId}`, dataToSend);
      } else {
        await axios.post('http://localhost:3001/recepciones', dataToSend);
      }
      handleClearForm();
      fetchData(); // Actualizar la lista después de guardar
    } catch (error) {
      console.error('Error saving recepcion:', error);
    }
  };

  const handleEdit = (recepcion) => {
    const fechaHora = recepcion.fechaHoraRecepcion ? new Date(recepcion.fechaHoraRecepcion).toISOString().slice(0, 16) : '';
    const fechaVenc = recepcion.fechaVencimiento ? new Date(recepcion.fechaVencimiento).toISOString().slice(0, 10) : '';

    setForm({
      fechaHoraRecepcion: fechaHora,
      numeroFactura: recepcion.numeroFactura,
      cantidad: recepcion.cantidad,
      lote: recepcion.lote,
      registroInvima: recepcion.registroInvima,
      fechaVencimiento: fechaVenc,
      descripcionEstado: recepcion.descripcionEstado,
      productoId: recepcion.productoId,
      proveedorId: recepcion.proveedorId
    });
    setEditingId(recepcion.idRecepcionesProductos);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/recepciones/${id}`);
      fetchData();
    } catch (error) {
      console.error('Error deleting recepcion:', error);
    }
  };

  const handleClearForm = () => {
    setForm({
      fechaHoraRecepcion: '',
      numeroFactura: '',
      cantidad: '',
      lote: '',
      registroInvima: '',
      fechaVencimiento: '',
      descripcionEstado: '',
      productoId: '',
      proveedorId: ''
    });
    setEditingId(null);
  };

  return (
    <div>

      {/* Formulario de Creación/Edición */}
      <div className="form-container">
        <h2>{editingId ? 'Actualizar Recepción' : 'Crear Recepción'}</h2>
        <form onSubmit={handleSubmit} className="proveedores-form">
          <label htmlFor="fechaHoraRecepcion">Fecha y Hora Receccion: </label>
          <input type="datetime-local" id='fechaHoraRecepcion' name="fechaHoraRecepcion" value={form.fechaHoraRecepcion} onChange={handleChange} placeholder="Fecha y Hora de Recepción" required />
          <input type="text" name="numeroFactura" value={form.numeroFactura} onChange={handleChange} placeholder="Número de Factura" required />
          <input type="number" name="cantidad" value={form.cantidad} onChange={handleChange} placeholder="Cantidad" required />
          <input type="text" name="lote" value={form.lote} onChange={handleChange} placeholder="Lote" required />
          <input type="text" name="registroInvima" value={form.registroInvima} onChange={handleChange} placeholder="Registro INVIMA" required />
          <label htmlFor="fechaVencimiento">Fecha de Vencimiento: </label>
          <input type="date" id="fechaVencimiento" name="fechaVencimiento" value={form.fechaVencimiento} onChange={handleChange} placeholder="Fecha de Vencimiento" required />
          <input type="text" name="descripcionEstado" value={form.descripcionEstado} onChange={handleChange} placeholder="Descripción de Estado" required />
          
          {/* Menú desplegable para seleccionar el Producto */}
          <select name="productoId" value={form.productoId} onChange={handleChange} required>
            <option value="">Seleccione un producto</option>
            {productos.map(prod => (
              <option key={prod.idProducto} value={prod.idProducto}>
                {prod.codigo} - {prod.nombre}
              </option>
            ))}
          </select>
          
          {/* Menú desplegable para seleccionar el Proveedor */}
          <select name="proveedorId" value={form.proveedorId} onChange={handleChange} required>
            <option value="">Seleccione un proveedor</option>
            {proveedores.map(prov => (
              <option key={prov.idProveedor} value={prov.idProveedor}>
                {prov.numeroIdentificacion} - {prov.nombreRazonSocial}
              </option>
            ))}
          </select>
          <div className="form-buttons">
          <button type="submit">{editingId ? 'Actualizar' : 'Crear'}</button>
          <button type="button" onClick={handleClearForm}>Limpiar</button>
          </div>
        </form>
      </div>

      {/* Formulario de Búsqueda */}
       <div className="search-form-container">
        <h2>Búsqueda de Recepción</h2>
        <div className="search-input-group">
          <input 
            type="text" 
            value={searchId} 
            onChange={(e) => setSearchId(e.target.value)} 
            placeholder="Buscar por ID de Recepción" 
          />
          <button onClick={handleSearch}>Buscar</button>
          <button onClick={showAllRecepciones}>Ver Todas</button>
        </div>
      </div>
      
      {/* Tabla de Recepciones */}
      <div className="table-container">
        <h2>Lista de Recepciones</h2>
        <table className="proveedores-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Fecha/Hora</th>
              <th>Nro. Factura</th>
              <th>Cantidad</th>
              <th>Lote</th>
              <th>INVIMA</th>
              <th>Vencimiento</th>
              <th>Estado</th>
              <th>Código Producto</th>
              <th>Nro. Proveedor</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {recepcionesToShow.map(recepcion => (
              <tr key={recepcion.idRecepcionesProductos}>
                <td>{recepcion.idRecepcionesProductos}</td>
                <td>{recepcion.fechaHoraRecepcion ? new Date(recepcion.fechaHoraRecepcion).toLocaleString() : ''}</td>
                <td>{recepcion.numeroFactura}</td>
                <td>{recepcion.cantidad}</td>
                <td>{recepcion.lote}</td>
                <td>{recepcion.registroInvima}</td>
                <td>{recepcion.fechaVencimiento ? new Date(recepcion.fechaVencimiento).toISOString().slice(0, 10) : ''}</td>
                <td>{recepcion.descripcionEstado}</td>
                {/* Usamos el método find() para buscar el producto y proveedor correspondientes */}
                
                <td>
                  {productos.find(p => p.idProducto === recepcion.productoId)?.codigo || 'No encontrado'}
                </td>
                <td>
                  {proveedores.find(p => p.idProveedor === recepcion.proveedorId)?.numeroIdentificacion || 'No encontrado'}
                </td>
                
              
                <td>
                  <button onClick={() => handleEdit(recepcion)}>Editar</button>
                  <button onClick={() => handleDelete(recepcion.idRecepcionesProductos)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Recepciones;