# Handles user registration
class UsersController < ApplicationController
  # Renders the page
  def new
    render inertia: "Auth/Signup"
  end

  def create
    user = User.new(user_params)
    if user.save
      # Log the user in right after signup
      session[:user_id] = user.id
      redirect_to dashboard_path
    else
      # Return validation errors to the React component or display
      render inertia: "Auth/Signup", props: { errors: user.errors.full_messages }
    end
  end

  private

  def user_params
    params.require(:user).permit(:email, :password, :password_confirmation)
  end
end
