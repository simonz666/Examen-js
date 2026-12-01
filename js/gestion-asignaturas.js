document.addEventListener('DOMContentLoaded', () => {
  if (!requireAuth('../index.html')) return;

  const examForm = document.getElementById('asign-form');
  const examFormTitle = document.getElementById('asign-form-title');
  const asignName = documen.getElementById("asign-name")
  const examIdInput = document.getElementById('asign-id');
  const codeInput = document.getElementById('asign-code');
  const titleInput = document.getElementById('exam-title');
  const descInput = document.getElementById('asign-description');
  const cancelAsignBtn = document.getElementById('asign-cancel-btn');
  const asignTbody = document.getElementById('asign-table-body');
  const asignFeedback = document.getElementById('asign-feedback');
  

  
  
  
  
  function resetForm() {
        form.reset();
    idInput.value = '';
  }
  
  function resetExamForm() {
    examForm.reset();
    examIdInput.value = '';
    examFormTitle.textContent = 'Crear Examen';
  }

  function renderAsigns() {
    const asign = getData(ASIGNS.name);
        asignTbody.replaceChildren();

    asign.forEach((asign) => {
      const tr = document.createElement('tr');
      const cells = [
        asign.name,
        asign.id,
        asign.credit,
        asign.description
      ];
          cells.forEach((value) => {
        const td = document.createElement('td');
        td.textContent = value;
        tr.appendChild(td);
      });


      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.textContent = 'Actualizar';
      editBtn.addEventListener('click', () => {
        asignName.value = asign.name
        examIdInput.value = asign.code;
        descInput.value = asign.description
        examFormTitle.textContent = 'Actualizar Asignatura';
      resetExamForm();
        
      });
  });
  cancelAsignBtn.addEventListener('click', () => {
    resetExamForm();
    asignFeedback.textContent = '';
  });
}
    renderAsigns()
});