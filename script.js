function showTab(id) {
  // Oculta todas las secciones
  document.querySelectorAll('.tab').forEach(tab => {
    tab.classList.remove('active');
  });

  // Muestra la sección seleccionada
  const selectedTab = document.getElementById(id);
  if (selectedTab) {
    selectedTab.classList.add('active');
  }
}