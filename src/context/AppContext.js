import React, { createContext, useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Employee state
  const [employees, setEmployees] = useState([
    {
      id: uuidv4(),
      fullName: 'John Doe',
      role: 'Dispatcher',
      phone: '555-0101',
      email: 'john@molina.com',
      username: 'john_doe',
      status: 'Active',
      createdAt: new Date().toISOString()
    },
    {
      id: uuidv4(),
      fullName: 'Jane Smith',
      role: 'Administrator',
      phone: '555-0102',
      email: 'jane@molina.com',
      username: 'jane_smith',
      status: 'Active',
      createdAt: new Date().toISOString()
    }
  ]);

  // Carrier state
  const [carriers, setCarriers] = useState([
    {
      id: uuidv4(),
      companyName: 'Swift Transport',
      mcNumber: 'MC-123456',
      dotNumber: 'DOT-789012',
      address: '123 Main St, USA',
      phone: '555-1000',
      email: 'info@swift.com',
      equipmentType: ['Dry Van', 'Reefer'],
      status: 'Active',
      internalNotes: 'Good carrier',
      documents: [],
      createdAt: new Date().toISOString()
    }
  ]);

  // Shipper state
  const [shippers, setShippers] = useState([
    {
      id: uuidv4(),
      shipperName: 'ABC Retail',
      primaryContact: 'Bob Johnson',
      phone: '555-2000',
      email: 'contact@abcretail.com',
      address: '456 Commerce Ave, USA',
      specialRequirements: 'Temperature controlled',
      notes: 'Reliable shipper',
      createdAt: new Date().toISOString()
    }
  ]);

  // Messages state
  const [messages, setMessages] = useState([
    {
      id: uuidv4(),
      from: 'john@molina.com',
      to: 'jane@molina.com',
      subject: 'Urgent Load',
      body: 'We have a time-sensitive load',
      timestamp: new Date().toISOString(),
      read: false,
      relatedEntity: { type: 'Load', id: 'load-1' }
    }
  ]);

  // Loads state
  const [loads, setLoads] = useState([
    {
      id: uuidv4(),
      shipperName: 'ABC Retail',
      carrierId: carriers[0]?.id,
      dispatcherId: employees[0]?.id,
      pickupLocation: '123 Warehouse Ln',
      deliveryLocation: '456 Retail Center',
      weight: '5000 lbs',
      equipmentType: 'Dry Van',
      status: 'In Transit',
      revenue: 2500,
      commission: 250,
      pickupDate: new Date().toISOString(),
      deliveryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString()
    }
  ]);

  // Employee functions
  const addEmployee = useCallback((employee) => {
    const newEmployee = {
      ...employee,
      id: uuidv4(),
      createdAt: new Date().toISOString()
    };
    setEmployees(prev => [...prev, newEmployee]);
    return newEmployee;
  }, []);

  const updateEmployee = useCallback((id, updates) => {
    setEmployees(prev =>
      prev.map(emp => emp.id === id ? { ...emp, ...updates } : emp)
    );
  }, []);

  const deleteEmployee = useCallback((id) => {
    setEmployees(prev => prev.filter(emp => emp.id !== id));
  }, []);

  // Carrier functions
  const addCarrier = useCallback((carrier) => {
    const newCarrier = {
      ...carrier,
      id: uuidv4(),
      createdAt: new Date().toISOString()
    };
    setCarriers(prev => [...prev, newCarrier]);
    return newCarrier;
  }, []);

  const updateCarrier = useCallback((id, updates) => {
    setCarriers(prev =>
      prev.map(carr => carr.id === id ? { ...carr, ...updates } : carr)
    );
  }, []);

  const deleteCarrier = useCallback((id) => {
    setCarriers(prev => prev.filter(carr => carr.id !== id));
  }, []);

  // Shipper functions
  const addShipper = useCallback((shipper) => {
    const newShipper = {
      ...shipper,
      id: uuidv4(),
      createdAt: new Date().toISOString()
    };
    setShippers(prev => [...prev, newShipper]);
    return newShipper;
  }, []);

  const updateShipper = useCallback((id, updates) => {
    setShippers(prev =>
      prev.map(ship => ship.id === id ? { ...ship, ...updates } : ship)
    );
  }, []);

  const deleteShipper = useCallback((id) => {
    setShippers(prev => prev.filter(ship => ship.id !== id));
  }, []);

  // Message functions
  const addMessage = useCallback((message) => {
    const newMessage = {
      ...message,
      id: uuidv4(),
      timestamp: new Date().toISOString(),
      read: false
    };
    setMessages(prev => [...prev, newMessage]);
    return newMessage;
  }, []);

  const markMessageAsRead = useCallback((id) => {
    setMessages(prev =>
      prev.map(msg => msg.id === id ? { ...msg, read: true } : msg)
    );
  }, []);

  // Load functions
  const addLoad = useCallback((load) => {
    const newLoad = {
      ...load,
      id: uuidv4(),
      createdAt: new Date().toISOString()
    };
    setLoads(prev => [...prev, newLoad]);
    return newLoad;
  }, []);

  const updateLoad = useCallback((id, updates) => {
    setLoads(prev =>
      prev.map(load => load.id === id ? { ...load, ...updates } : load)
    );
  }, []);

  // Search functions
  const search = useCallback((query) => {
    const lowerQuery = query.toLowerCase();
    return {
      employees: employees.filter(e =>
        e.fullName.toLowerCase().includes(lowerQuery) ||
        e.email.toLowerCase().includes(lowerQuery) ||
        e.username.toLowerCase().includes(lowerQuery)
      ),
      carriers: carriers.filter(c =>
        c.companyName.toLowerCase().includes(lowerQuery) ||
        c.email.toLowerCase().includes(lowerQuery) ||
        c.mcNumber.toLowerCase().includes(lowerQuery)
      ),
      shippers: shippers.filter(s =>
        s.shipperName.toLowerCase().includes(lowerQuery) ||
        s.email.toLowerCase().includes(lowerQuery) ||
        s.primaryContact.toLowerCase().includes(lowerQuery)
      )
    };
  }, [employees, carriers, shippers]);

  const value = {
    // Employees
    employees,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    // Carriers
    carriers,
    addCarrier,
    updateCarrier,
    deleteCarrier,
    // Shippers
    shippers,
    addShipper,
    updateShipper,
    deleteShipper,
    // Messages
    messages,
    addMessage,
    markMessageAsRead,
    // Loads
    loads,
    addLoad,
    updateLoad,
    // Search
    search
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = React.useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
