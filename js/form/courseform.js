function select_courseform_func() {
  var select = document.getElementById("courseidd");
  var typevalue = select.options[select.selectedIndex].value;

  if (typevalue == "Under Graduate") {
    document.getElementById("branchid").innerHTML =
      "<select name='program' id='branchid' class='form-control architects-select validate[required]'><option value='' selected='selected'>Select Your Course*</option><option value='B. Tech'>B. Tech</option>\
<option value='B. Pharm'>B. Pharm</option>\
<option value='BFA'>BFA</option>\
<option value='B.Des'> B.Des</option>\
<option value='LLB'>LLB</option>\
<option value='BHM'>BHM</option>\
<option value='B.Ed'>B.Ed</option>\
</select>";
  } else if (typevalue == "Post Graduate") {
    document.getElementById("branchid").innerHTML =
      "<select name='program' id='branchid' class='form-control validate[required]'><option value='' selected='selected'>Select Your Course*</option><option value='M.Des'>M.Des</option>\
<option value='M.Tech'>M.Tech</option>\
<option value='M.Pharm'>M.Pharm</option>\
<option value='MBA'>MBA</option>\
<option value='MCA'>MCA</option>\
<option value='MFA'>MFA</option>\
<option value='M.Ed'>M.Ed</option>\
<option value='LLM'>LLM</option>\
</select>";
  } else if (typevalue == "Technology") {
    document.getElementById("branchid").innerHTML =
      "<select name='program' id='branchid' class='form-control validate[required]'><option value='' selected='selected'>Select Your Program*</option><option value='Technology1' >BSc(Chem/Bio-Chem/Microbiology/ Life Science/Zoology/Botany)</option>\
<option value='Technology2' >BSc-Data Science</option>\
<option value='Technology3' >BSc-MSc Integrated Biomedical</option>\
<option value='Technology4' >BSc-MSc Environment Sci Dual Degree</option>\
<option value='Technology5' >MSc-Chemistry</option>\
<option value='Technology7' >MSc-Life Sciences</option>\
<option value='Technology8' >MSc-Biochemistry</option>\
<option value='Technology9' >MSc-Biotechnology</option>\
</select>";
  } else if (typevalue == "Management") {
    document.getElementById("branchid").innerHTML =
      "<select name='program' id='branchid' class='form-control validate[required]'><option value='' selected='selected'>Select Your Program*</option><option value='Management1' >B Arch</option>\
			<option value='Management2' >B Design - Interior</option>\
			<option value='Management3' >BLAD-Landscape</option>\
			<option value='Management4' >PhD</option>\
			<option value='Management5' >Education/Management</option>\
			<option value='Management6' >Sciences/Engineering</option>\
</select>";
  } else if (typevalue == "School Of Engineering And Technology") {
    document.getElementById("branchid").innerHTML =
      "<select name='program' id='branchid' class='form-control validate[required]'><option value='' selected='selected'>Select Your Program*</option><option value='BCA' >BCA</option>\
<option value='B.Tech' >B.Tech</option>\
<option value='MSc-Business Analytics' >MSc-Business Analytics</option>\
<option value='M.Tech' >M.Tech</option>\
</select>";
  }
}
