import React, { useState, useEffect } from 'react';
import axios from 'axios';

import '../styles/styles-proveedores.css';

const Proveedores = () => {
  const [proveedores, setProveedores] = useState([]);
  const [proveedoresToShow, setProveedoresToShow] = useState([]);
  const [form, setForm] = useState({
    tipoIdentificacion: '',
    numeroIdentificacion: '',
    nombreRazonSocial: '',
    direccion: '',
    nombreContacto: '',
    celularContacto: '',
    actividadEconomica: ''
  });
  const [editingNumeroIdentificacion, setEditingNumeroIdentificacion] = useState(null);
  const [searchNumeroIdentificacion, setSearchNumeroIdentificacion] = useState('');

  useEffect(() => {
    fetchProveedores();
  }, []);

  const fetchProveedores = async () => {
    try {
      const response = await axios.get('http://localhost:3001/proveedores');
      setProveedores(response.data);
      setProveedoresToShow(response.data);
    } catch (error) {
      console.error('Error fetching proveedores:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSearch = async () => {
    try {
      const response = await axios.get(`http://localhost:3001/proveedores/${searchNumeroIdentificacion}`);
      if (response.data) {
        setProveedoresToShow([response.data]);
      } else {
        setProveedoresToShow([]);
      }
    } catch (error) {
      console.error('Error fetching single proveedor:', error);
      setProveedoresToShow([]);
    }
  };

  const showAllProveedores = () => {
    setProveedoresToShow(proveedores);
    setSearchNumeroIdentificacion('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const parsedActividadEconomica = form.actividadEconomica.split(',').map(item => item.trim());
      const updatedForm = { ...form, actividadEconomica: parsedActividadEconomica };

      if (editingNumeroIdentificacion) {
        await axios.put(`http://localhost:3001/proveedores/${editingNumeroIdentificacion}`, updatedForm);
      } else {
        await axios.post('http://localhost:3001/proveedores', updatedForm);
      }
      handleClearForm(); // Limpiar el formulario después de enviar
      fetchProveedores(); // <--- Esta es la línea que actualiza la tabla
    } catch (error) {
      console.error('Error saving proveedor:', error);
    }
  };

  const handleEdit = (proveedor) => {
    const actividad = typeof proveedor.actividadEconomica === 'string'
      ? JSON.parse(proveedor.actividadEconomica)
      : proveedor.actividadEconomica;

    setForm({
      tipoIdentificacion: proveedor.tipoIdentificacion,
      numeroIdentificacion: proveedor.numeroIdentificacion,
      nombreRazonSocial: proveedor.nombreRazonSocial,
      direccion: proveedor.direccion,
      nombreContacto: proveedor.nombreContacto,
      celularContacto: proveedor.celularContacto,
      actividadEconomica: Array.isArray(actividad) ? actividad.join(', ') : ''
    });
    setEditingNumeroIdentificacion(proveedor.numeroIdentificacion);
  };

  const handleDelete = async (numeroIdentificacion) => {
    try {
      await axios.delete(`http://localhost:3001/proveedores/${numeroIdentificacion}`);
      fetchProveedores();
    } catch (error) {
      console.error('Error deleting proveedor:', error);
    }
  };

  const handleClearForm = () => {
    setForm({
      tipoIdentificacion: '',
      numeroIdentificacion: '',
      nombreRazonSocial: '',
      direccion: '',
      nombreContacto: '',
      celularContacto: '',
      actividadEconomica: ''
    });
    setEditingNumeroIdentificacion(null);
  };

  return (
    <div>
      {/* Formulario de Creación/Edición */}
      <div className="form-container">
        <h2>{editingNumeroIdentificacion ? 'Actualizar Proveedor' : 'Crear Proveedor'}</h2>
        <form onSubmit={handleSubmit} className="proveedores-form">
          <input type="text" name="tipoIdentificacion" value={form.tipoIdentificacion} onChange={handleChange} placeholder="Tipo de Identificación" required />
          <input type="text" name="numeroIdentificacion" value={form.numeroIdentificacion} onChange={handleChange} placeholder="Número de Identificación" required />
          <input type="text" name="nombreRazonSocial" value={form.nombreRazonSocial} onChange={handleChange} placeholder="Nombre o Razón Social" required />
          <input type="text" name="direccion" value={form.direccion} onChange={handleChange} placeholder="Dirección" />
          <input type="text" name="nombreContacto" value={form.nombreContacto} onChange={handleChange} placeholder="Nombre de Contacto" />
          <input type="text" name="celularContacto" value={form.celularContacto} onChange={handleChange} placeholder="Celular de Contacto" />
          <input type="text" name="actividadEconomica" value={form.actividadEconomica} onChange={handleChange} placeholder="Actividad Económica (códigos separados por coma)" />
          <div className="form-buttons">
            <button type="submit">{editingNumeroIdentificacion ? 'Actualizar' : 'Crear'}</button>
            <button type="button" onClick={handleClearForm}>Limpiar</button>
          </div>
        </form>
      </div>

      {/* Formulario de Búsqueda */}
      <div className="search-form-container">
        <h2>Búsqueda de Proveedor</h2>
        <div className="search-input-group">
          <input 
            type="text" 
            value={searchNumeroIdentificacion} 
            onChange={(e) => setSearchNumeroIdentificacion(e.target.value)} 
            placeholder="Buscar por Número de Identificación" 
          />
          <button onClick={handleSearch}>Buscar</button>
          <button onClick={showAllProveedores}>Ver Todos</button>
        </div>
      </div>
      
      {/* Tabla de Proveedores */}
      <div className="table-container">
        <h2>Lista de Proveedores</h2>
        <table className="proveedores-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Tipo Identificación</th>
              <th>Número Identificación</th>
              <th>Nombre/Razón Social</th>
              <th>Dirección</th>
              <th>Nombre de Contacto</th>
              <th>Celular de Contacto</th>
              <th>Actividad Económica</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {proveedoresToShow.map(proveedor => (
              <tr key={proveedor.numeroIdentificacion}>
                <td>{proveedor.idProveedor}</td>
                <td>{proveedor.tipoIdentificacion}</td>
                <td>{proveedor.numeroIdentificacion}</td>
                <td>{proveedor.nombreRazonSocial}</td>
                <td>{proveedor.direccion}</td>
                <td>{proveedor.nombreContacto}</td>
                <td>{proveedor.celularContacto}</td>
                <td>{Array.isArray(proveedor.actividadEconomica) ? proveedor.actividadEconomica.join(', ') : proveedor.actividadEconomica}</td>
                <td>
                  <button onClick={() => handleEdit(proveedor)}>Editar</button>
                  <button onClick={() => handleDelete(proveedor.numeroIdentificacion)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Proveedores;