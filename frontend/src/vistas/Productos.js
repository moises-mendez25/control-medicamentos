import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Productos = () => {
  const [productos, setProductos] = useState([]);
  const [productosToShow, setProductosToShow] = useState([]);
  const [form, setForm] = useState({
    codigo: '',
    nombre: '',
    descripcion: '',
    estado: '',
    nombreLaboratorio: '',
    fechaRegistro: ''
  });
  const [editingCodigo, setEditingCodigo] = useState(null);
  const [searchCodigo, setSearchCodigo] = useState('');

  useEffect(() => {
    fetchProductos();
  }, []);

  const fetchProductos = async () => {
    try {
      const response = await axios.get('http://localhost:3001/productos');
      setProductos(response.data);
      setProductosToShow(response.data);
    } catch (error) {
      console.error('Error fetching productos:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSearch = async () => {
    try {
      const response = await axios.get(`http://localhost:3001/productos/${searchCodigo}`);
      if (response.data) {
        setProductosToShow([response.data]);
      } else {
        setProductosToShow([]);
      }
    } catch (error) {
      console.error('Error fetching single producto:', error);
      setProductosToShow([]);
    }
  };

  const showAllProductos = () => {
    setProductosToShow(productos);
    setSearchCodigo('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const dataToSend = { ...form };
      if (dataToSend.fechaRegistro === '') {
        dataToSend.fechaRegistro = null;
      }

      if (editingCodigo) {
        await axios.put(`http://localhost:3001/productos/${editingCodigo}`, dataToSend);
      } else {
        await axios.post('http://localhost:3001/productos', dataToSend);
      }
      handleClearForm();
      fetchProductos();
    } catch (error) {
      console.error('Error saving producto:', error);
    }
  };

  const handleEdit = (producto) => {
    const fechaFormateada = producto.fechaRegistro ? new Date(producto.fechaRegistro).toISOString().slice(0, 10) : '';
    setForm({
      codigo: producto.codigo,
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      estado: producto.estado,
      nombreLaboratorio: producto.nombreLaboratorio,
      fechaRegistro: fechaFormateada
    });
    setEditingCodigo(producto.codigo);
  };

  const handleDelete = async (codigo) => {
    try {
      await axios.delete(`http://localhost:3001/productos/${codigo}`);
      fetchProductos();
    } catch (error) {
      console.error('Error deleting producto:', error);
    }
  };

  const handleClearForm = () => {
    setForm({
      codigo: '',
      nombre: '',
      descripcion: '',
      estado: '',
      nombreLaboratorio: '',
      fechaRegistro: ''
    });
    setEditingCodigo(null);
  };

  return (
    <div>
      {/* Formulario de Creación/Edición */}
      <div className="form-container">
        <h2>{editingCodigo ? 'Actualizar Producto' : 'Crear Producto'}</h2>
        <form onSubmit={handleSubmit} className="proveedores-form">
          <input type="text" name="codigo" value={form.codigo} onChange={handleChange} placeholder="Código" required />
          <input type="text" name="nombre" value={form.nombre} onChange={handleChange} placeholder="Nombre" required />
          <input type="text" name="descripcion" value={form.descripcion} onChange={handleChange} placeholder="Descripción" />
          {/* Campo de selección para el estado */}
          <select name="estado" value={form.estado} onChange={handleChange} required>
            <option value="">Seleccione un estado</option>
            <option value="activo">Activo</option>
            <option value="inactivo">Inactivo</option>
          </select>
          <input type="text" name="nombreLaboratorio" value={form.nombreLaboratorio} onChange={handleChange} placeholder="Nombre Laboratorio" />
          <label htmlFor="fechaRegistro">Fecha registro:</label>
          <input type="date" id='fechaRegistro' name="fechaRegistro" value={form.fechaRegistro} onChange={handleChange} placeholder="Fecha de Registro" required />
          <div className="form-buttons">
            <button type="submit">{editingCodigo ? 'Actualizar' : 'Crear'}</button>
            <button type="button" onClick={handleClearForm}>Limpiar</button>
          </div>
        </form>
      </div>

      {/* Formulario de Búsqueda */}
      <div className="search-form-container">
        <h2>Búsqueda de Producto</h2>
        <div className="search-input-group">
          <input
            type="text"
            value={searchCodigo}
            onChange={(e) => setSearchCodigo(e.target.value)}
            placeholder="Buscar por Código"
          />
          <button onClick={handleSearch}>Buscar</button>
          <button onClick={showAllProductos}>Ver Todos</button>
        </div>
      </div>

      {/* Tabla de Productos */}
      <div className="table-container">
        <h2>Lista de Productos</h2>
        <table className="proveedores-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Código</th>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Estado</th>
              <th>Laboratorio</th>
              <th>Fecha Registro</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productosToShow.map(producto => (
              <tr key={producto.codigo}>
                <td>{producto.idProducto}</td>
                <td>{producto.codigo}</td>
                <td>{producto.nombre}</td>
                <td>{producto.descripcion}</td>
                <td>{producto.estado}</td>
                <td>{producto.nombreLaboratorio}</td>
                <td>{producto.fechaRegistro ? producto.fechaRegistro.slice(0, 10) : ''}</td>
                <td>
                  <button onClick={() => handleEdit(producto)}>Editar</button>
                  <button onClick={() => handleDelete(producto.codigo)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Productos;