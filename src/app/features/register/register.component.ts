import { Component, inject } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/auth/services/auth.service';
import { HttpErrorResponse } from '@angular/common/http';
import { Subscription } from 'rxjs';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ ReactiveFormsModule,RouterLink,RouterLinkActive],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {

  private readonly authService=inject(AuthService);
  private readonly router=inject(Router);
  msgError:string="";
  loading:boolean=false;
  registerSubscribe:Subscription=new Subscription

  registerForm:FormGroup=new FormGroup({
    name:new FormControl('',[Validators.required,Validators.minLength(3)]),
    username:new FormControl(''),
    email:new FormControl('',[Validators.required,Validators.email]),
    dateOfBirth:new FormControl('',Validators.required),
    gender:new FormControl('',Validators.required),
    password:new FormControl('',[Validators.required,
      Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)
    ]),
    rePassword:new FormControl('',Validators.required)
  },{validators:[this.confirmPassword]})


  confirmPassword(group:AbstractControl){
    const password=group.get("password")?.value;
    const rePassword=group.get("rePassword")?.value;

    if(rePassword!==password && rePassword!==""){
      group.get("rePassword")?.setErrors({mismatch:true})
      return {mismatch:true}
    }
    return null
  }

  showPassword(e:HTMLInputElement):void{
    if(e.type==="password"){
      e.type="text"
    }
    else{
      e.type="password"
    }
  }

  submitForm():void{
    if(this.registerForm.valid){
      // console.log(this.registerForm.value);
      this.loading=true
      this.registerSubscribe.unsubscribe()

      this.registerSubscribe= this.authService.signUp(this.registerForm.value).subscribe({
        next:(res)=>{
          if(res.success){
            console.log(res);
            this.router.navigate(['/login'])
          }
          
        },
        error:(err:HttpErrorResponse)=>{
         this.msgError= err.error.message
          this.loading=false
        },
        complete:()=>{
          this.loading=false
        }
      })

    }
    else{
      this.registerForm.markAllAsTouched()
    }
    
  }
}
