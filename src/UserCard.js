import React from 'react';
import PropTypes from 'prop-types';

function UserCard({ name, email, phone, website, company, username }) {
  return (
    <div className="card mb-4 shadow-sm">
      <div className="card-body">
        <div className="row align-items-center">
          <div className="col-auto text-center">
            <img
              src={`https://avatars.dicebear.com/v2/avataaars/${username}.svg?options[mood][]=happy`}
              alt={name}
              style={{ width: 80, height:80}}
            />
          </div>
          <div className="col">
            <h5 className="card-title">{name}</h5>
            <p className="card-text mb-1"><strong>Email:</strong> {email}</p>
            <p className="card-text mb-1"><strong>Phone:</strong> {phone}</p>
            <p className="card-text mb-1"><strong>Website:</strong> <a href={`http://${website}`} target="_blank" rel="noopener noreferrer">{website}</a></p>
            <p className="card-text mb-0"><strong>Company:</strong> {company?.name}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

UserCard.propTypes = {
  name: PropTypes.string.isRequired,
  email: PropTypes.string.isRequired,
  phone: PropTypes.string.isRequired,
  website: PropTypes.string.isRequired,
  company: PropTypes.object.isRequired,
  username: PropTypes.string.isRequired,
};

export default UserCard;
