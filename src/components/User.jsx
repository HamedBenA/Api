import React from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

const User = ({ user }) => {
  if (!user) return null;

  const avatarUrl = `https://i.pravatar.cc/300?u=${encodeURIComponent(user.email)}`;

  return (
    <div>
      <Card style={{ width: '18rem' }}>
        <Card.Img variant="top" src={avatarUrl} alt={user.name} />
        <Card.Body>
          <Card.Title>{user.name}</Card.Title>
          <Card.Text>
            <div>{user.email}</div>
            <div>{user.phone}</div>
            <div>{user.company?.name}</div>
          </Card.Text>
          <Button variant="primary">Add</Button>
        </Card.Body>
      </Card>
    </div>
  );
};

export default User;