import { Component, inject } from '@angular/core';
import { AuthService } from '../../core/auth/services/auth.service';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-change-password',
  imports: [ReactiveFormsModule],
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.css',
})
export class ChangePasswordComponent {
  private readonly authService=inject(AuthService)
  private readonly fb = inject(FormBuilder);
  private readonly router=inject(Router)
  loading:boolean=false;


  changePasswordForm: FormGroup = this.fb.group({
    password: ['', [Validators.required]],
    newPassword: ['', [Validators.required, Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]],
    rePassword:['',Validators.required]
  },{validators:[this.confirmPassword]});

   showPassword(e:HTMLInputElement):void{
    if(e.type==="password"){
      e.type="text"
    }
    else{
      e.type="password"
    }
  }
  confirmPassword(group:AbstractControl){
    const password=group.get("newPassword")?.value;
    const rePassword=group.get("rePassword")?.value;

    if(rePassword!==password && rePassword!==""){
      group.get("rePassword")?.setErrors({mismatch:true})
      return {mismatch:true}
    }
    return null
  }

  
 
  onSubmit() {
  if (this.changePasswordForm.valid) {
    this.loading=true
        const { password, newPassword } = this.changePasswordForm.value;

    this.authService.changePassword({ password, newPassword }).subscribe({
      next: (res) => {
        console.log(res);
        if(res.success){
          localStorage.setItem("socialToken",res.data.token)
            this.router.navigate(['/feed'])
        }
      },
      error:(err)=>{
          this.loading=false
          if(err.success==="false"){
            localStorage.removeItem("socialToken")
            this.router.navigate(['/login'])
          }
        },
        complete:()=>{
          this.loading=false
        }
      
    });
    
  }
}
  
}
