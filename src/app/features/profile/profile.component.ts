import { Component, inject, OnInit } from '@angular/core';
import { ProfileService } from '../../core/auth/services/profile.service';
import { Profile } from '../../core/models/profile.interface';
import { PostsService } from '../../core/auth/services/posts.service';
import { Post } from '../../core/models/post.interface';
import { CommentPostComponent } from "../feed/components/feed-content/comment-post/comment-post.component";
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-profile',
  imports: [CommentPostComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})
export class ProfileComponent implements OnInit{

  private readonly profileService=inject(ProfileService)
  private readonly postsService=inject(PostsService)
  private readonly activatedRoute=inject(ActivatedRoute)
  profileList:Profile={} as Profile
  userPosts:Post[]=[]
  userId:string=''
  openedStates: boolean[] = [];
  isMyProfile:boolean=false


  ngOnInit(): void {
    this.loadProfile()
    
  }

  loadProfile(){
    this.activatedRoute.paramMap.subscribe((param)=>{
      const userId=param.get("id")
      if(userId){
        this.isMyProfile=false
        this.getUserProfile(userId)
        this.getUserPosts(userId)
      }
      else{
        this.isMyProfile=true
        this.getMyProfile()
      }
    })
  }
 


  getMyProfile():void{
    this.profileService.getMyProfile().subscribe({
      next:(res)=>{
        console.log(res.data.user);
        this.profileList= res.data.user
        this.userId=res.data.user._id
        this.getUserPosts(this.userId)
      },

    })
  }
  getUserPosts(userId:string):void{
    this.postsService.getUserPost(userId).subscribe({
      next:(res)=>{
        console.log(res);
        this.userPosts=res.data.posts
      }
    })
  }
  getUserProfile(userId:string):void{
    this.profileService.getUserProfile(userId).subscribe({
      next:(res)=>{
        console.log('result',res.data.user);
        this.profileList=res.data.user
        
      }
    })
  }
}
