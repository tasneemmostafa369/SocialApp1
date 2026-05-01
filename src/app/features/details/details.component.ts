import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PostsService } from '../../core/auth/services/posts.service';
import { Post } from '../../core/models/post.interface';
import { CommentPostComponent } from "../feed/components/feed-content/comment-post/comment-post.component";

@Component({
  selector: 'app-details',
  imports: [CommentPostComponent],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css',
})
export class DetailsComponent implements OnInit{

  private readonly activatedRoute=inject(ActivatedRoute)
  private readonly postsService=inject(PostsService)
  postId:string=''
  postDetails:Post={} as Post
  showComments: boolean = false;

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((param)=>{
      this.postId= param.get("id")!
      this.getPostDetails()
    })
  }

  getPostDetails():void{
    this.postsService.getSinglePosts(this.postId).subscribe({
      next:(res)=>{
        console.log(res);
        this.postDetails= res.data.post
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }

}
