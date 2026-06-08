import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Student-Form';

  @ViewChild('StudentForm') StudentForm !: NgForm
  GenderArr =[
    {Gender:'Male',},
    {Gender: 'Female'},
    {Gender:'Other'}];


  onSubmit(){
    if(this.StudentForm.invalid){
      //Mark every control as tuched 
      this.StudentForm.form.markAllAsTouched()
      return
    }
    console.log(this.StudentForm)
    console.log(this.StudentForm.value)
    // this.StudentForm.reset()
  }
}
