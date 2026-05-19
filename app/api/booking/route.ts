import { NextRequest, NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';

const uri = "mongodb+srv://devang:devang29@cluster0.ncovyar.mongodb.net/?appName=Cluster0";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { studentName, parentName, phone, email, standard, board, message } = body;

    // Validate required fields
    if (!studentName || !parentName || !phone || !standard || !board) {
      return NextResponse.json(
        { error: 'Please fill in all required fields' },
        { status: 400 }
      );
    }

    // Connect to MongoDB
    const client = new MongoClient(uri);
    await client.connect();
    
    const database = client.db('deepak_tutorials');
    const bookings = database.collection('bookings');
    
    // Insert booking
    const booking = {
      studentName,
      parentName,
      phone,
      email: email || '',
      standard,
      board,
      message: message || '',
      createdAt: new Date(),
      status: 'pending'
    };
    
    await bookings.insertOne(booking);
    await client.close();

    // Generate WhatsApp message
    const whatsappMessage = `New Admission Inquiry - Deepak Tutorials%0A%0AStudent Name: ${studentName}%0AParent Name: ${parentName}%0APhone: ${phone}%0AEmail: ${email || 'Not provided'}%0AStandard: ${standard}%0ABoard: ${board}%0AMessage: ${message || 'No message'}`;
    
    return NextResponse.json({
      success: true,
      message: 'Booking submitted successfully',
      whatsappUrl: `https://wa.me/919969024201?text=${whatsappMessage}`
    });
  } catch (error) {
    console.error('Booking error:', error);
    return NextResponse.json(
      { error: 'Failed to submit booking. Please try again.' },
      { status: 500 }
    );
  }
}
