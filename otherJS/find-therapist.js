// Fetch therapists from the backend API
async function fetchTherapists() {
  try {
    const response = await fetch('http://localhost:5000/api/therapists');
    const data = await response.json();
    
    const therapistProfilesContainer = document.querySelector('.therapist-profiles');
    
    data.forEach(therapist => {
      const therapistCard = document.createElement('div');
      therapistCard.classList.add('therapist-card');

      therapistCard.innerHTML = `
        <img src="${therapist.image}" alt="${therapist.name}" />
        <h3>${therapist.name}</h3>
        <p>Specialization: ${therapist.specialization}</p>
        <p>Location: ${therapist.location}</p>
        <a href="mailto:${therapist.email}">Contact</a>
      `;
      
      therapistProfilesContainer.appendChild(therapistCard);
    });
  } catch (error) {
    console.error('Error fetching therapists:', error);
    // You can add an error message to the UI here if desired
  }
}

// Call fetchTherapists when the page loads
document.addEventListener('DOMContentLoaded', fetchTherapists);
