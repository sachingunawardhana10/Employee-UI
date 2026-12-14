import React from 'react';

const ListGroup: React.FC = () => {
    const departments: string[] = ['Administration', 'Nursing', 'Pharmacy'];

    return (
        <>
            <h3>Departments</h3>
            <ul className="list-group">
                {departments.map((department, index)=>(
                    <li key={index} className="list-group-item">
                        {department}
                    </li>
                ))}
            </ul>
        </>
    )
} 