# Handles creation and viewing of encrypted messages
class MessagesController < ApplicationController
  # Only logged-in ousers can create or delete messages
  # show is public so anyone with the link can view it
  before_action :require_login, only: [ :new, :create, :destroy ]

  def new
    render inertia: "Messages/Create"
  end

  def create
    # Messages are always associated to their owner
    message = current_user.messages.build(message_params)

    if message.save
      render inertia: "Messages/Success", props: {
        # URL is passed to the Success page so it can append on the key fragment
        url: view_message_url(message.slug),
        expires_at: message.expires_at
      }
    else
      render inertia: "Messages/Create", props: { errors: message.errors.full_messages }
    end
  end

  def show
    message = Message.find_by(slug: params[:slug])

    # Treat missing messages the same as expired to avoid leaking information
    return render inertia: "Messages/Expired" if message.nil? || message.expired?
    return render inertia: "Messages/AlreadyViewed" if message.viewed?

    # Mark as viewed before returning
    # This ensures one-time access even on race conditions
    message.update!(viewed_at: Time.current)

    # Only the encrypted part is sent to the server 
    # The key never touches the server
    render inertia: "Messages/View", props: { encrypted_content: message.encrypted_content }
  end

  # Scoped to current_user to prevent users from deleting eachother's messages
  def destroy
    current_user.messages.find(params[:id]).destroy
    redirect_to dashboard_path
  end

  private

  def message_params
    params.require(:message).permit(:encrypted_content, encryption_metadata: {})
  end
end
